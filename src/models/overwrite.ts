import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The rule to follow when generating a version of the data export file. You have the choice to
 * overwrite the previous version or to be delivered in addition to the previous versions.
 * Overwriting exports can save on Amazon S3 storage costs. Creating new export versions allows you
 * to track the changes in cost and usage data over time.
 */
export const Overwrite = {
  CreateNewReport: "CREATE_NEW_REPORT",
  OverwriteReport: "OVERWRITE_REPORT",
} as const;
export type Overwrite = (typeof Overwrite)[keyof typeof Overwrite] | (string & {});

export const overwriteSchema: EnumSchema<Overwrite> = s.enumOf<Overwrite>(Overwrite);
