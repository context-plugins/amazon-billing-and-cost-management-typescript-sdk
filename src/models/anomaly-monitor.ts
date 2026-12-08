import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expressionSchema, type Expression } from "./expression.js";
import { monitorDimensionSchema, type MonitorDimension } from "./monitor-dimension.js";
import { monitorTypeSchema, type MonitorType } from "./monitor-type.js";

export type AnomalyMonitor = {
  /** The Amazon Resource Name (ARN) value. */
  monitorArn?: string;
  /** The name of the monitor. */
  monitorName: string;
  /** The date when the monitor was created. */
  creationDate?: string;
  /** The date when the monitor was last updated. */
  lastUpdatedDate?: string;
  /** The date when the monitor last evaluated for anomalies. */
  lastEvaluatedDate?: string;
  /**
   * The type of the monitor. Set this to DIMENSIONAL for an Amazon Web Services managed monitor.
   * Amazon Web Services managed monitors automatically track up to the top 5,000 values by cost
   * within a dimension of your choosing. Each dimension value is evaluated independently. If you
   * start incurring cost in a new value of your chosen dimension, it will automatically be analyzed
   * by an Amazon Web Services managed monitor. Set this to CUSTOM for a customer managed monitor.
   * Customer managed monitors let you select specific dimension values that get monitored in
   * aggregate. For more information about monit
   */
  monitorType: MonitorType;
  /**
   * For customer managed monitors, do not specify this field. For Amazon Web Services managed
   * monitors, this field controls which cost dimension is automatically analyzed by the monitor.
   * For TAG and COST_CATEGORY dimensions, you must also specify MonitorSpecification to configure
   * the specific tag or cost category key to analyze.
   */
  monitorDimension?: MonitorDimension;
  monitorSpecification?: Expression;
  /** The value for evaluated dimensions. */
  dimensionalValueCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const anomalyMonitorSchema: Schema<AnomalyMonitor> = s.object<AnomalyMonitor>(
  {
    monitorArn: s.optional(s.string()),
    monitorName: s.string(),
    creationDate: s.optional(s.string()),
    lastUpdatedDate: s.optional(s.string()),
    lastEvaluatedDate: s.optional(s.string()),
    monitorType: monitorTypeSchema,
    monitorDimension: s.optional(s.lazy(() => monitorDimensionSchema)),
    monitorSpecification: s.optional(s.lazy(() => expressionSchema)),
    dimensionalValueCount: s.optional(s.int()),
    _keysMap: {
      monitorArn: "MonitorArn",
      monitorName: "MonitorName",
      creationDate: "CreationDate",
      lastUpdatedDate: "LastUpdatedDate",
      lastEvaluatedDate: "LastEvaluatedDate",
      monitorType: "MonitorType",
      monitorDimension: "MonitorDimension",
      monitorSpecification: "MonitorSpecification",
      dimensionalValueCount: "DimensionalValueCount",
    },
  },
  { additionalProperties: s.json() },
);
