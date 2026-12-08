import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  featureRecommendedActionSchema,
  type FeatureRecommendedAction,
} from "./feature-recommended-action.js";
import { severitySchema, type Severity } from "./severity.js";
import { typeRecommendedActionSchema, type TypeRecommendedAction } from "./type-recommended-action.js";

export type RecommendedAction = {
  /** The ID for the recommended action. */
  id?: string;
  /** The type of action you can take by adopting the recommended action. */
  type?: TypeRecommendedAction;
  /** The account that the recommended action is for. */
  accountId?: string;
  /** The severity associated with the recommended action. */
  severity?: Severity;
  /** The feature associated with the recommended action. */
  feature?: FeatureRecommendedAction;
  /** Context that applies to the recommended action. */
  context?: Record<string, string>;
  /** The possible next steps to execute the recommended action. */
  nextSteps?: string[];
  /** The time when the recommended action status was last updated. */
  lastUpdatedTimeStamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendedActionSchema: Schema<RecommendedAction> = s.object<RecommendedAction>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeRecommendedActionSchema)),
    accountId: s.optional(s.string()),
    severity: s.optional(s.lazy(() => severitySchema)),
    feature: s.optional(s.lazy(() => featureRecommendedActionSchema)),
    context: s.optional(s.record(s.string(), s.string())),
    nextSteps: s.optional(s.array(s.string())),
    lastUpdatedTimeStamp: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
