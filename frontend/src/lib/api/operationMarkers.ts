import { OperationMarkerSchema, type OperationMarker } from '@stockroom/contracts';

export const OPERATION_STORAGE_KEY = 'stockroom.operations.v1';
export class MarkerStorageFailure extends Error {}
const bytes = (value: string) => new TextEncoder().encode(value).byteLength;
export const markerIdentity = (marker: OperationMarker) =>
  `${marker.principalId}:${marker.workspaceId}:${marker.action}:${marker.operationKey}`;
export function readOperationMarkers(): { markers: OperationMarker[]; failure: string | null } {
  try {
    const raw = sessionStorage.getItem(OPERATION_STORAGE_KEY);
    if (raw === null) return { markers: [], failure: null };
    if (bytes(raw) > 41_002)
      return {
        markers: [],
        failure: 'Recovery storage exceeds its bounds. New postings are blocked.',
      };
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) throw new Error();
    const markers: OperationMarker[] = [];
    let invalid = value.length > 20;
    for (const item of value) {
      const parsed = OperationMarkerSchema.safeParse(item);
      if (!parsed.success || bytes(JSON.stringify(item)) > 2_048) {
        invalid = true;
        continue;
      }
      if (markers.some((existing) => markerIdentity(existing) === markerIdentity(parsed.data))) {
        invalid = true;
        continue;
      }
      markers.push(parsed.data);
    }
    return {
      markers,
      failure: invalid
        ? 'Recovery storage contains invalid or excessive entries. New postings are blocked.'
        : null,
    };
  } catch {
    return { markers: [], failure: 'Recovery storage is unavailable. New postings are blocked.' };
  }
}
function writeMarkers(markers: OperationMarker[]) {
  if (
    markers.length > 20 ||
    markers.some((marker) => bytes(JSON.stringify(OperationMarkerSchema.parse(marker))) > 2_048)
  )
    throw new MarkerStorageFailure(
      'Recovery storage is full. Inspect unresolved operations before posting.',
    );
  const serialized = JSON.stringify(markers);
  try {
    sessionStorage.setItem(OPERATION_STORAGE_KEY, serialized);
    if (sessionStorage.getItem(OPERATION_STORAGE_KEY) !== serialized) throw new Error();
  } catch {
    throw new MarkerStorageFailure(
      'Recovery storage could not be written. This new posting was not sent.',
    );
  }
}
/** All scopes count towards capacity; a hidden marker is never silently evicted. */
export function retainOperationMarker(input: OperationMarker): void {
  const marker = OperationMarkerSchema.parse(input);
  const current = readOperationMarkers();
  if (current.failure) throw new MarkerStorageFailure(current.failure);
  const previous = current.markers.find(
    (entry) => markerIdentity(entry) === markerIdentity(marker),
  );
  if (previous) {
    if (previous.sourceId !== marker.sourceId || previous.submittedAt !== marker.submittedAt)
      throw new MarkerStorageFailure('The existing operation marker differs from this command.');
    writeMarkers(current.markers);
    return;
  }
  writeMarkers([...current.markers, marker]);
}
/** Only conclusive acceptance, or proof that this first attempt never dispatched/rolled back. */
export function removeOperationMarker(marker: OperationMarker): void {
  const current = readOperationMarkers();
  if (current.failure) throw new MarkerStorageFailure(current.failure);
  writeMarkers(
    current.markers.filter(
      (entry) =>
        markerIdentity(entry) !== markerIdentity(marker) ||
        entry.sourceId !== marker.sourceId ||
        entry.submittedAt !== marker.submittedAt,
    ),
  );
}
