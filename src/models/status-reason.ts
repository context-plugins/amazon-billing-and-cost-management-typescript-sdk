import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusReason = {
  SourceViewUnhealthy: "SOURCE_VIEW_UNHEALTHY",
  SourceViewUpdating: "SOURCE_VIEW_UPDATING",
  SourceViewAccessDenied: "SOURCE_VIEW_ACCESS_DENIED",
  SourceViewNotFound: "SOURCE_VIEW_NOT_FOUND",
  CyclicDependency: "CYCLIC_DEPENDENCY",
  SourceViewDepthExceeded: "SOURCE_VIEW_DEPTH_EXCEEDED",
  AggregateSource: "AGGREGATE_SOURCE",
  ViewOwnerNotManagementAccount: "VIEW_OWNER_NOT_MANAGEMENT_ACCOUNT",
} as const;
export type StatusReason = (typeof StatusReason)[keyof typeof StatusReason] | (string & {});

export const statusReasonSchema: EnumSchema<StatusReason> = s.enumOf<StatusReason>(StatusReason);
