import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The unit. */
export const Unit = {
  Hrs: "Hrs",
  LambdaGbSecond: "Lambda-GB-Second",
  Request: "Request",
  AcuHr: "ACU-Hr",
  ReadRequestUnits: "ReadRequestUnits",
  WriteRequestUnits: "WriteRequestUnits",
  ReadCapacityUnitHrs: "ReadCapacityUnit-Hrs",
  WriteCapacityUnitHrs: "WriteCapacityUnit-Hrs",
  ReplicatedWriteRequestUnits: "ReplicatedWriteRequestUnits",
  ReplicatedWriteCapacityUnitHrs: "ReplicatedWriteCapacityUnit-Hrs",
  GbHours: "GB-Hours",
  Dpu: "DPU",
  ElastiCacheProcessingUnit: "ElastiCacheProcessingUnit",
  DcuHr: "DCU-Hr",
  NcuHr: "NCU-hr",
  OcuHours: "OCU-hours",
  Jobs: "Jobs",
} as const;
export type Unit = (typeof Unit)[keyof typeof Unit] | (string & {});

export const unitSchema: EnumSchema<Unit> = s.enumOf<Unit>(Unit);
