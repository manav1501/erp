import { z } from 'zod';
import { BlockerGroupSchema } from './access.js';

export const ArchivePreviewSchema = z.strictObject({
  eligible: z.boolean(),
  alreadyArchived: z.boolean(),
  blockers: z
    .array(BlockerGroupSchema)
    .max(10)
    .refine(
      (groups) =>
        new Set(groups.map((group) => group.category)).size === groups.length &&
        groups.reduce((count, group) => count + group.examples.length, 0) <= 25,
    ),
});

export type ArchivePreview = z.infer<typeof ArchivePreviewSchema>;
