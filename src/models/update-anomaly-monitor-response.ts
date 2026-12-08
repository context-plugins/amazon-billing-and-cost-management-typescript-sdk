import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAnomalyMonitorResponse = {
  /** A cost anomaly monitor ARN. */
  monitorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAnomalyMonitorResponseSchema: Schema<UpdateAnomalyMonitorResponse> =
  s.object<UpdateAnomalyMonitorResponse>(
    {
      monitorArn: s.string(),
      _keysMap: {
        monitorArn: "MonitorArn",
      },
    },
    { additionalProperties: s.json() },
  );
