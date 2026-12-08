import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createTieringInputSchema, type CreateTieringInput } from "./create-tiering-input.js";
import { scopeVariantAnoapgSchema, type ScopeVariantAnoapg } from "./scope-variant-anoapg.js";
import { typeMarkupSchema, type TypeMarkup } from "./type-markup.js";

export type CreatePricingRuleRequest = {
  /** The pricing rule name. The names must be unique to each pricing rule. */
  name: string;
  /** The pricing rule description. */
  description?: string;
  /**
   * The scope of pricing rule that indicates if it's globally applicable, or it's service-specific.
   */
  scope: ScopeVariantAnoapg;
  /** The type of pricing rule. */
  type: TypeMarkup;
  /**
   * A percentage modifier that's applied on the public pricing rates. Your entry will be rounded to
   * the nearest 2 decimal places.
   */
  modifierPercentage?: number;
  /**
   * If the Scope attribute is set to SERVICE or SKU, the attribute indicates which service the
   * PricingRule is applicable for.
   */
  service?: string;
  /** A map that contains tag keys and tag values that are attached to a pricing rule. */
  tags?: Record<string, string>;
  /**
   * The seller of services provided by Amazon Web Services, their affiliates, or third-party
   * providers selling services via Amazon Web Services Marketplace.
   */
  billingEntity?: string;
  tiering?: CreateTieringInput;
  /**
   * Usage type is the unit that each service uses to measure the usage of a specific type of
   * resource. If the Scope attribute is set to SKU, this attribute indicates which usage type the
   * PricingRule is modifying. For example, USW2-BoxUsage:m2.2xlarge describes an M2 High Memory
   * Double Extra Large instance in the US West (Oregon) Region.
   */
  usageType?: string;
  /**
   * Operation is the specific Amazon Web Services action covered by this line item. This describes
   * the specific usage of the line item. If the Scope attribute is set to SKU, this attribute
   * indicates which operation the PricingRule is modifying. For example, a value of
   * RunInstances:0202 indicates the operation of running an Amazon EC2 instance.
   */
  operation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPricingRuleRequestSchema: Schema<CreatePricingRuleRequest> =
  s.object<CreatePricingRuleRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      scope: scopeVariantAnoapgSchema,
      type: typeMarkupSchema,
      modifierPercentage: s.optional(s.float64()),
      service: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      billingEntity: s.optional(s.string()),
      tiering: s.optional(s.lazy(() => createTieringInputSchema)),
      usageType: s.optional(s.string()),
      operation: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        description: "Description",
        scope: "Scope",
        type: "Type",
        modifierPercentage: "ModifierPercentage",
        service: "Service",
        tags: "Tags",
        billingEntity: "BillingEntity",
        tiering: "Tiering",
        usageType: "UsageType",
        operation: "Operation",
      },
    },
    { additionalProperties: s.json() },
  );
