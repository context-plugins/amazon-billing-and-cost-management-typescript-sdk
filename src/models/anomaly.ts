import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalyScoreSchema, type AnomalyScore } from "./anomaly-score.js";
import { feedbackSchema, type Feedback } from "./feedback.js";
import { impactSchema, type Impact } from "./impact.js";
import { rootCauseSchema, type RootCause } from "./root-cause.js";

export type Anomaly = {
  /** The unique identifier for the anomaly. */
  anomalyId: string;
  /** The first day the anomaly is detected. */
  anomalyStartDate?: string;
  /** The last day the anomaly is detected. */
  anomalyEndDate?: string;
  /**
   * The dimension for the anomaly (for example, an Amazon Web Services service in a service
   * monitor).
   */
  dimensionValue?: string;
  /** The list of identified root causes for the anomaly. */
  rootCauses?: RootCause[];
  anomalyScore: AnomalyScore;
  impact: Impact;
  /** The Amazon Resource Name (ARN) for the cost monitor that generated this anomaly. */
  monitorArn: string;
  /** The feedback value. */
  feedback?: Feedback;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalySchema: Schema<Anomaly> = s.object<Anomaly>(
  {
    anomalyId: s.string(),
    anomalyStartDate: s.optional(s.string()),
    anomalyEndDate: s.optional(s.string()),
    dimensionValue: s.optional(s.string()),
    rootCauses: s.optional(s.array(s.lazy(() => rootCauseSchema))),
    anomalyScore: anomalyScoreSchema,
    impact: impactSchema,
    monitorArn: s.string(),
    feedback: s.optional(s.lazy(() => feedbackSchema)),
    _keysMap: {
      anomalyId: "AnomalyId",
      anomalyStartDate: "AnomalyStartDate",
      anomalyEndDate: "AnomalyEndDate",
      dimensionValue: "DimensionValue",
      rootCauses: "RootCauses",
      anomalyScore: "AnomalyScore",
      impact: "Impact",
      monitorArn: "MonitorArn",
      feedback: "Feedback",
    },
  },
  { additionalProperties: s.json() },
);
