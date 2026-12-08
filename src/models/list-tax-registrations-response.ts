import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountDetailsSchema, type AccountDetails } from "./account-details.js";

export type ListTaxRegistrationsResponse = {
  /**
   * The list of account details. This contains account Ids and TRN Information for each of the
   * linked accounts.
   */
  accountDetails: AccountDetails[];
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTaxRegistrationsResponseSchema: Schema<ListTaxRegistrationsResponse> =
  s.object<ListTaxRegistrationsResponse>(
    {
      accountDetails: s.array(s.lazy(() => accountDetailsSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
