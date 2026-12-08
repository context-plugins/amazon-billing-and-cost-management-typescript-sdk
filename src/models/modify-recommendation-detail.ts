import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetInstanceSchema, type TargetInstance } from "./target-instance.js";

export type ModifyRecommendationDetail = {
  /** Determines whether this instance type is the Amazon Web Services default recommendation. */
  targetInstances?: TargetInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyRecommendationDetailSchema: Schema<ModifyRecommendationDetail> =
  s.object<ModifyRecommendationDetail>(
    {
      targetInstances: s.optional(s.array(s.lazy(() => targetInstanceSchema))),
      _keysMap: {
        targetInstances: "TargetInstances",
      },
    },
    { additionalProperties: s.json() },
  );
