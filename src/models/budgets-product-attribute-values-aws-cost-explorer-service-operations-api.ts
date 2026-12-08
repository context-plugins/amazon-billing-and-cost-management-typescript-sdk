import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchOptionAbsentSchema, type MatchOptionAbsent } from "./match-option-absent.js";

export type BudgetsProductAttributeValuesAwsCostExplorerServiceOperationsApi = {
  /**
   * The name of the product attribute to filter on. Valid values are the following: feature – The
   * feature that was used, such as On-demand Inference. inferenceType – The type of inference
   * usage, such as Input tokens or Output tokens. model – The model, such as Claude Sonnet 5 or
   * Claude Haiku 4.5. provider – The model provider, such as Anthropic, Cohere, or Amazon. Keys are
   * case-sensitive.
   */
  key: string;
  /**
   * The specific values of the product attribute, such as Claude Sonnet 5 for the model key. Values
   * are matched exactly. Values is required unless MatchOptions is ABSENT. To match costs that have
   * no value for the key, set MatchOptions to ABSENT and omit Values.
   */
  values?: string[];
  /**
   * The match options for the ProductAttributes filter. Valid values: ABSENT – Matches costs that
   * have no value for the attribute. CASE_SENSITIVE – Requires an exact case match. EQUALS –
   * Matches costs where the attribute equals the specified value. Specify either EQUALS or ABSENT.
   * You can add CASE_SENSITIVE to EQUALS, but you can't use it by itself or with ABSENT.
   */
  matchOptions?: MatchOptionAbsent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetsProductAttributeValuesAwsCostExplorerServiceOperationsApiSchema: Schema<BudgetsProductAttributeValuesAwsCostExplorerServiceOperationsApi> =
  s.object<BudgetsProductAttributeValuesAwsCostExplorerServiceOperationsApi>(
    {
      key: s.string(),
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
