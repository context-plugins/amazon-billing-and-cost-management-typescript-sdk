import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoTransferBillingGroupCreationPreference = {
  /**
   * Specifies whether Billing Conductor automatically creates billing groups for the billing
   * transfer. The preference is disabled by default.
   */
  enabled: boolean;
  /**
   * The Amazon Resource Name (ARN) of the pricing plan to apply to the automatically created
   * billing groups. This value is required when Enabled is true, and must be omitted when Enabled
   * is false.
   */
  pricingPlanArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoTransferBillingGroupCreationPreferenceSchema: Schema<AutoTransferBillingGroupCreationPreference> =
  s.object<AutoTransferBillingGroupCreationPreference>(
    {
      enabled: s.boolean(),
      pricingPlanArn: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        pricingPlanArn: "PricingPlanArn",
      },
    },
    { additionalProperties: s.json() },
  );
