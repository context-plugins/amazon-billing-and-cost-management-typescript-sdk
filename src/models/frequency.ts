import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The frequency that anomaly notifications are sent. Notifications are sent either over email (for
 * DAILY and WEEKLY frequencies) or SNS (for IMMEDIATE frequency). For more information, see
 * Creating an Amazon SNS topic for anomaly notifications.
 */
export const Frequency = {
  Daily: "DAILY",
  Immediate: "IMMEDIATE",
  Weekly: "WEEKLY",
} as const;
export type Frequency = (typeof Frequency)[keyof typeof Frequency] | (string & {});

export const frequencySchema: EnumSchema<Frequency> = s.enumOf<Frequency>(Frequency);
