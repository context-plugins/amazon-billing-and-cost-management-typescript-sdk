import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAnomalyMonitorResponse = {
  /** The unique identifier of your newly created cost anomaly detection monitor. */
  monitorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAnomalyMonitorResponseSchema: Schema<CreateAnomalyMonitorResponse> =
  s.object<CreateAnomalyMonitorResponse>(
    {
      monitorArn: s.string(),
      _keysMap: {
        monitorArn: "MonitorArn",
      },
    },
    { additionalProperties: s.json() },
  );
