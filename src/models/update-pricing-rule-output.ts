import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeVariantAnoapgSchema, type ScopeVariantAnoapg } from "./scope-variant-anoapg.js";
import { typeDiscountSchema, type TypeDiscount } from "./type-discount.js";
import { updateTieringInputSchema, type UpdateTieringInput } from "./update-tiering-input.js";

export type UpdatePricingRuleOutput = {
  /** The Amazon Resource Name (ARN) of the successfully updated pricing rule. */
  arn?: string;
  /** The new name of the pricing rule. The name must be unique to each pricing rule. */
  name?: string;
  /** The new description for the pricing rule. */
  description?: string;
  /**
   * The scope of pricing rule that indicates if it's globally applicable, or it's service-specific.
   */
  scope?: ScopeVariantAnoapg;
  /** The new pricing rule type. */
  type?: TypeDiscount;
  /** The new modifier to show pricing plan rates as a percentage. */
  modifierPercentage?: number;
  /**
   * If the Scope attribute is set to SERVICE, the attribute indicates which service the PricingRule
   * is applicable for.
   */
  service?: string;
  /** The pricing plans count that this pricing rule is associated with. */
  associatedPricingPlanCount?: number;
  /** The most recent time the pricing rule was modified. */
  lastModifiedTime?: number;
  /**
   * The seller of services provided by Amazon Web Services, their affiliates, or third-party
   * providers selling services via Amazon Web Services Marketplace.
   */
  billingEntity?: string;
  tiering?: UpdateTieringInput;
  /**
   * Usage type is the unit that each service uses to measure the usage of a specific type of
   * resource. If the Scope attribute is set to SKU, this attribute indicates which usage type the
   * PricingRule is modifying. For example, USW2-BoxUsage:m2.2xlarge describes an M2 High Memory
   * Double Extra Large instance in the US West (Oregon) Region.
   */
  usageType?: string;
  /**
   * Operation refers to the specific Amazon Web Services covered by this line item. This describes
   * the specific usage of the line item. If the Scope attribute is set to SKU, this attribute
   * indicates which operation the PricingRule is modifying. For example, a value of
   * RunInstances:0202 indicates the operation of running an Amazon EC2 instance.
   */
  operation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePricingRuleOutputSchema: Schema<UpdatePricingRuleOutput> =
  s.object<UpdatePricingRuleOutput>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      scope: s.optional(s.lazy(() => scopeVariantAnoapgSchema)),
      type: s.optional(s.lazy(() => typeDiscountSchema)),
      modifierPercentage: s.optional(s.float64()),
      service: s.optional(s.string()),
      associatedPricingPlanCount: s.optional(s.int()),
      lastModifiedTime: s.optional(s.int()),
      billingEntity: s.optional(s.string()),
      tiering: s.optional(s.lazy(() => updateTieringInputSchema)),
      usageType: s.optional(s.string()),
      operation: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        description: "Description",
        scope: "Scope",
        type: "Type",
        modifierPercentage: "ModifierPercentage",
        service: "Service",
        associatedPricingPlanCount: "AssociatedPricingPlanCount",
        lastModifiedTime: "LastModifiedTime",
        billingEntity: "BillingEntity",
        tiering: "Tiering",
        usageType: "UsageType",
        operation: "Operation",
      },
    },
    { additionalProperties: s.json() },
  );
