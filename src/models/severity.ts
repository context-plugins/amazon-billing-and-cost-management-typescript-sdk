import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The severity associated with the recommended action. */
export const Severity = {
  Info: "INFO",
  Warning: "WARNING",
  Critical: "CRITICAL",
} as const;
export type Severity = (typeof Severity)[keyof typeof Severity] | (string & {});

export const severitySchema: EnumSchema<Severity> = s.enumOf<Severity>(Severity);
