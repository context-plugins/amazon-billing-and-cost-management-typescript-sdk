import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BusinessSupportSubscriptionContract = {
  /** The account ID associated with this subscription contract. */
  accountId: string;
  /**
   * The name of the Support plan for this subscription contract. Valid values: AWSSupportBusiness
   * (Business Support plan), AWSSupportDeveloper (Developer Support plan), AWSSupportEssential
   * (Basic Support plan).
   */
  planName: string;
  /** The start date of the subscription contract. */
  contractStartDate: string;
  /** The end date of the subscription contract. */
  contractEndDate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const businessSupportSubscriptionContractSchema: Schema<BusinessSupportSubscriptionContract> =
  s.object<BusinessSupportSubscriptionContract>(
    {
      accountId: s.string(),
      planName: s.string(),
      contractStartDate: s.string(),
      contractEndDate: s.string(),
    },
    { additionalProperties: s.json() },
  );
