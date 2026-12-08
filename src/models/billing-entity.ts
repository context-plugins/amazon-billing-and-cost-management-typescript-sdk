import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Helps you identify whether your invoices are for Amazon Web Services Marketplace or for purchases
 * of other Amazon Web Services services.
 */
export const BillingEntity = {
  Aws: "AWS",
  AwsMarketplace: "AWS_MARKETPLACE",
} as const;
export type BillingEntity = (typeof BillingEntity)[keyof typeof BillingEntity] | (string & {});

export const billingEntitySchema: EnumSchema<BillingEntity> = s.enumOf<BillingEntity>(BillingEntity);
