import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvideAnomalyFeedbackResponse = {
  /** The ID of the modified cost anomaly. */
  anomalyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provideAnomalyFeedbackResponseSchema: Schema<ProvideAnomalyFeedbackResponse> =
  s.object<ProvideAnomalyFeedbackResponse>(
    {
      anomalyId: s.string(),
      _keysMap: {
        anomalyId: "AnomalyId",
      },
    },
    { additionalProperties: s.json() },
  );
