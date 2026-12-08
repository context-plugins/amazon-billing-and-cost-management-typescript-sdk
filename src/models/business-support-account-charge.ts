import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { businessSupportDiscountSchema, type BusinessSupportDiscount } from "./business-support-discount.js";
import {
  businessSupportServiceSpendSchema,
  type BusinessSupportServiceSpend,
} from "./business-support-service-spend.js";
import {
  businessSupportTierChargeSchema,
  type BusinessSupportTierCharge,
} from "./business-support-tier-charge.js";

export type BusinessSupportAccountCharge = {
  /** The linked account ID. */
  accountId: string;
  /**
   * The Support plan name for this account. Valid values: AWSSupportBusiness (Business Support
   * plan), AWSSupportDeveloper (Developer Support plan), AWSSupportEssential (Basic Support plan).
   */
  supportPlanName: string;
  /** The total Business Support charge amount for this account in the billing month. */
  totalCharge: string;
  /**
   * The total Support-eligible spend used as the basis for calculating the Business Support charge
   * for this account.
   */
  totalUsageBasis: string;
  /**
   * The tier-level charges that make up the total Business Support charge for this account. Each
   * tier represents a spend range with its own rate.
   */
  tierCharges?: BusinessSupportTierCharge[];
  supportDiscount?: BusinessSupportDiscount;
  /** The Support-eligible spend broken down by contributing service for this account. */
  supportEligibleSpendByService?: BusinessSupportServiceSpend[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const businessSupportAccountChargeSchema: Schema<BusinessSupportAccountCharge> =
  s.object<BusinessSupportAccountCharge>(
    {
      accountId: s.string(),
      supportPlanName: s.string(),
      totalCharge: s.string(),
      totalUsageBasis: s.string(),
      tierCharges: s.optional(s.array(s.lazy(() => businessSupportTierChargeSchema))),
      supportDiscount: s.optional(s.lazy(() => businessSupportDiscountSchema)),
      supportEligibleSpendByService: s.optional(s.array(s.lazy(() => businessSupportServiceSpendSchema))),
    },
    { additionalProperties: s.json() },
  );
