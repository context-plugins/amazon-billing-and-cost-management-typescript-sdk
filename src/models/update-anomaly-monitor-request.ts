import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAnomalyMonitorRequest = {
  /** Cost anomaly monitor Amazon Resource Names (ARNs). */
  monitorArn: string;
  /** The new name for the cost anomaly monitor. */
  monitorName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAnomalyMonitorRequestSchema: Schema<UpdateAnomalyMonitorRequest> =
  s.object<UpdateAnomalyMonitorRequest>(
    {
      monitorArn: s.string(),
      monitorName: s.optional(s.string()),
      _keysMap: {
        monitorArn: "MonitorArn",
        monitorName: "MonitorName",
      },
    },
    { additionalProperties: s.json() },
  );
