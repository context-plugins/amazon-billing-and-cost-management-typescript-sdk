import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCreditsRequest = {
  /** The Amazon Web Services account ID. Must be a 12-digit numeric string. */
  accountId: string;
  /**
   * The start date for the credit period as Unix epoch seconds. Must be a past date that is not
   * more than one year before the current date.
   */
  startDate: string;
  /**
   * The end date for the credit period as Unix epoch seconds. Must not be a future date and must be
   * on or after startDate. Defaults to the current date when omitted.
   */
  endDate?: string;
  /**
   * When true and the caller is the management account, the response aggregates credits across the
   * entire consolidated billing family. When false or omitted, returns only credits for the
   * specified accountId.
   */
  payerAccountFlag?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCreditsRequestSchema: Schema<GetCreditsRequest> = s.object<GetCreditsRequest>(
  {
    accountId: s.string(),
    startDate: s.string(),
    endDate: s.optional(s.string()),
    payerAccountFlag: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
