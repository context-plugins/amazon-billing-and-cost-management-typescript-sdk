import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeSchema, type Scope } from "./scope.js";
import { tieringSchema, type Tiering } from "./tiering.js";
import { typeMarkupSchema, type TypeMarkup } from "./type-markup.js";

export type PricingRuleListElement = {
  /** The name of a pricing rule. */
  name?: string;
  /** The Amazon Resource Name (ARN) used to uniquely identify a pricing rule. */
  arn?: string;
  /** The pricing rule description. */
  description?: string;
  /**
   * The scope of pricing rule that indicates if it is globally applicable, or if it is
   * service-specific.
   */
  scope?: Scope;
  /** The type of pricing rule. */
  type?: TypeMarkup;
  /** A percentage modifier applied on the public pricing rates. */
  modifierPercentage?: number;
  /**
   * If the Scope attribute is SERVICE, this attribute indicates which service the PricingRule is
   * applicable for.
   */
  service?: string;
  /** The pricing plans count that this pricing rule is associated with. */
  associatedPricingPlanCount?: number;
  /** The time when the pricing rule was created. */
  creationTime?: number;
  /** The most recent time when the pricing rule was modified. */
  lastModifiedTime?: number;
  /**
   * The seller of services provided by Amazon Web Services, their affiliates, or third-party
   * providers selling services via Amazon Web Services Marketplace.
   */
  billingEntity?: string;
  tiering?: Tiering;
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

export const pricingRuleListElementSchema: Schema<PricingRuleListElement> = s.object<PricingRuleListElement>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    description: s.optional(s.string()),
    scope: s.optional(s.lazy(() => scopeSchema)),
    type: s.optional(s.lazy(() => typeMarkupSchema)),
    modifierPercentage: s.optional(s.float64()),
    service: s.optional(s.string()),
    associatedPricingPlanCount: s.optional(s.int()),
    creationTime: s.optional(s.int()),
    lastModifiedTime: s.optional(s.int()),
    billingEntity: s.optional(s.string()),
    tiering: s.optional(s.lazy(() => tieringSchema)),
    usageType: s.optional(s.string()),
    operation: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      arn: "Arn",
      description: "Description",
      scope: "Scope",
      type: "Type",
      modifierPercentage: "ModifierPercentage",
      service: "Service",
      associatedPricingPlanCount: "AssociatedPricingPlanCount",
      creationTime: "CreationTime",
      lastModifiedTime: "LastModifiedTime",
      billingEntity: "BillingEntity",
      tiering: "Tiering",
      usageType: "UsageType",
      operation: "Operation",
    },
  },
  { additionalProperties: s.json() },
);
