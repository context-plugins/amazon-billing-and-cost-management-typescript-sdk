import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  costCategoryProcessingStatusSchema,
  type CostCategoryProcessingStatus,
} from "./cost-category-processing-status.js";

export type CostCategoryReference = {
  /** The unique identifier for your cost category. */
  costCategoryArn?: string;
  name?: string;
  /** The cost category's effective start date. */
  effectiveStart?: string;
  /** The cost category's effective end date. */
  effectiveEnd?: string;
  /** The number of rules that are associated with a specific cost category. */
  numberOfRules?: number;
  /** The list of processing statuses for Cost Management products for a specific cost category. */
  processingStatus?: CostCategoryProcessingStatus[];
  /** A list of unique cost category values in a specific cost category. */
  values?: string[];
  defaultValue?: string;
  /** The resource types supported by a specific cost category. */
  supportedResourceTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costCategoryReferenceSchema: Schema<CostCategoryReference> = s.object<CostCategoryReference>(
  {
    costCategoryArn: s.optional(s.string()),
    name: s.optional(s.string()),
    effectiveStart: s.optional(s.string()),
    effectiveEnd: s.optional(s.string()),
    numberOfRules: s.optional(s.int()),
    processingStatus: s.optional(s.array(s.lazy(() => costCategoryProcessingStatusSchema))),
    values: s.optional(s.array(s.string())),
    defaultValue: s.optional(s.string()),
    supportedResourceTypes: s.optional(s.array(s.string())),
    _keysMap: {
      costCategoryArn: "CostCategoryArn",
      name: "Name",
      effectiveStart: "EffectiveStart",
      effectiveEnd: "EffectiveEnd",
      numberOfRules: "NumberOfRules",
      processingStatus: "ProcessingStatus",
      values: "Values",
      defaultValue: "DefaultValue",
      supportedResourceTypes: "SupportedResourceTypes",
    },
  },
  { additionalProperties: s.json() },
);
