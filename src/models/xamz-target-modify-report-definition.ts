import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyReportDefinition = {
  AwsOrigamiServiceGatewayServiceModifyReportDefinition:
    "AWSOrigamiServiceGatewayService.ModifyReportDefinition",
} as const;
export type XAmzTargetModifyReportDefinition =
  | (typeof XAmzTargetModifyReportDefinition)[keyof typeof XAmzTargetModifyReportDefinition]
  | (string & {});

export const xAmzTargetModifyReportDefinitionSchema: EnumSchema<XAmzTargetModifyReportDefinition> =
  s.enumOf<XAmzTargetModifyReportDefinition>(XAmzTargetModifyReportDefinition);
