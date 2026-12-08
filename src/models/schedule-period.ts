import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SchedulePeriod = {
  /**
   * The start time of the schedule period. If not specified, defaults to the time of the create or
   * update request. The start time cannot be more than 5 minutes before the time of the request.
   */
  startTime?: Date;
  /**
   * The end time of the schedule period. If not specified, defaults to 3 years from the time of the
   * create or update request. The maximum allowed value is 3 years from the current time. Setting
   * an end time beyond this limit returns a ValidationException.
   */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schedulePeriodSchema: Schema<SchedulePeriod> = s.object<SchedulePeriod>(
  {
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
