import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAnomalyMonitorRequest = {
  /** The unique identifier of the cost anomaly monitor that you want to delete. */
  monitorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAnomalyMonitorRequestSchema: Schema<DeleteAnomalyMonitorRequest> =
  s.object<DeleteAnomalyMonitorRequest>(
    {
      monitorArn: s.string(),
      _keysMap: {
        monitorArn: "MonitorArn",
      },
    },
    { additionalProperties: s.json() },
  );
