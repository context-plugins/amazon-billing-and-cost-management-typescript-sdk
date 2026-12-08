import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutReportDefinition = {
  AwsOrigamiServiceGatewayServicePutReportDefinition: "AWSOrigamiServiceGatewayService.PutReportDefinition",
} as const;
export type XAmzTargetPutReportDefinition =
  | (typeof XAmzTargetPutReportDefinition)[keyof typeof XAmzTargetPutReportDefinition]
  | (string & {});

export const xAmzTargetPutReportDefinitionSchema: EnumSchema<XAmzTargetPutReportDefinition> =
  s.enumOf<XAmzTargetPutReportDefinition>(XAmzTargetPutReportDefinition);
