import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether you want Amazon Web Services to overwrite the previous version of each report or to
 * deliver the report in addition to the previous versions.
 */
export const ReportVersioning = {
  CreateNewReport: "CREATE_NEW_REPORT",
  OverwriteReport: "OVERWRITE_REPORT",
} as const;
export type ReportVersioning = (typeof ReportVersioning)[keyof typeof ReportVersioning] | (string & {});

export const reportVersioningSchema: EnumSchema<ReportVersioning> =
  s.enumOf<ReportVersioning>(ReportVersioning);
