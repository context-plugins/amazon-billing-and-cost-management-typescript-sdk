import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyDimensionValuesSchema, type KeyDimensionValues } from "./key-dimension-values.js";
import { matchOptionAbsentSchema, type MatchOptionAbsent } from "./match-option-absent.js";

export type DimensionValuesAwsCostExplorerServiceOperationsApi = {
  /**
   * The names of the metadata types that you can use to filter and group your results. For example,
   * AZ returns a list of Availability Zones. Not all dimensions are supported in each API. Refer to
   * the documentation for each specific API to see what is supported. LINKED_ACCOUNT_NAME and
   * SERVICE_CODE can only be used in CostCategoryRule. ANOMALY_TOTAL_IMPACT_ABSOLUTE and
   * ANOMALY_TOTAL_IMPACT_PERCENTAGE can only be used in AnomalySubscriptions. Use PRODUCT_ATTRIBUTE
   * only as the Dimension in GetDimensionValues. To filter or group by product attributes, use the
   * ProductAttributes field of Expression or t
   */
  key?: KeyDimensionValues;
  /**
   * The metadata values that you can use to filter and group your results. You can use
   * GetDimensionValues to find specific values.
   */
  values?: string[];
  /**
   * The match options that you can use to filter your results. MatchOptions is only applicable for
   * actions related to cost category and Anomaly Subscriptions. Refer to the documentation for each
   * specific API to see what is supported. The default values for MatchOptions are EQUALS and
   * CASE_SENSITIVE.
   */
  matchOptions?: MatchOptionAbsent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionValuesAwsCostExplorerServiceOperationsApiSchema: Schema<DimensionValuesAwsCostExplorerServiceOperationsApi> =
  s.object<DimensionValuesAwsCostExplorerServiceOperationsApi>(
    {
      key: s.optional(s.lazy(() => keyDimensionValuesSchema)),
      values: s.optional(s.array(s.string())),
      matchOptions: s.optional(s.array(s.lazy(() => matchOptionAbsentSchema))),
      _keysMap: {
        key: "Key",
        values: "Values",
        matchOptions: "MatchOptions",
      },
    },
    { additionalProperties: s.json() },
  );
