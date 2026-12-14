import { ObjectId, type ClientSession, type Db } from 'mongodb';
import { eventDateRange, localDayKey, shiftDay } from '../inventory/localDay.js';

export type OperationTrendDay = {
  date: string;
  purchaseReceive: number;
  salesShip: number;
  transferDispatch: number;
  transferReceive: number;
  countPost: number;
};

function emptyOperationDay(date: string): OperationTrendDay {
  return {
    date,
    purchaseReceive: 0,
    salesShip: 0,
    transferDispatch: 0,
    transferReceive: 0,
    countPost: 0,
  };
}

function dayKeys(fromInclusive: string, days: number): string[] {
  return Array.from({ length: days }, (_, index) => shiftDay(fromInclusive, index));
}

/**
 * Workspace-wide posting-operation activity by local day.
 * Not warehouse-filterable: posting_operations has no embedded warehouse snapshot.
 */
export async function readOperationTrend(
  db: Db,
  workspaceId: ObjectId,
  timezone: string,
  observedAt: string,
  rangeDays: 7 | 14 | 30 | 90,
  session: ClientSession | undefined,
  remaining: () => number,
): Promise<OperationTrendDay[]> {
  // "Today" is the workspace's local calendar day for the observed instant, not its UTC date.
  const endDay = localDayKey(new Date(observedAt), timezone);
  const startDay = shiftDay(endDay, -(rangeDays - 1));
  const acceptedAt = eventDateRange(startDay, endDay, timezone);
  const rows = await db
    .collection('posting_operations')
    .aggregate(
      [
        {
          $match: {
            workspaceId,
            status: 'accepted',
            action: {
              $in: [
                'purchase.receive',
                'sales.ship',
                'transfer.dispatch',
                'transfer.receive',
                'count.post',
              ],
            },
            acceptedAt,
          },
        },
        {
          $group: {
            _id: {
              day: {
                $dateToString: { format: '%Y-%m-%d', date: '$acceptedAt', timezone },
              },
              action: '$action',
            },
            count: { $sum: 1 },
          },
        },
      ],
      session ? { session, timeoutMS: remaining() } : { timeoutMS: remaining() },
    )
    .toArray();
  const series = new Map(dayKeys(startDay, rangeDays).map((date) => [date, emptyOperationDay(date)]));
  for (const row of rows) {
    const day = String(row._id.day);
    const entry = series.get(day);
    if (!entry) continue;
    const count = Number(row.count) || 0;
    switch (row._id.action) {
      case 'purchase.receive':
        entry.purchaseReceive += count;
        break;
      case 'sales.ship':
        entry.salesShip += count;
        break;
      case 'transfer.dispatch':
        entry.transferDispatch += count;
        break;
      case 'transfer.receive':
        entry.transferReceive += count;
        break;
      case 'count.post':
        entry.countPost += count;
        break;
      default:
        break;
    }
  }
  return [...series.values()];
}
