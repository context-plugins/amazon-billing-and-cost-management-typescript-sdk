import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReportDefinitions = {
  AwsOrigamiServiceGatewayServiceDescribeReportDefinitions:
    "AWSOrigamiServiceGatewayService.DescribeReportDefinitions",
} as const;
export type XAmzTargetDescribeReportDefinitions =
  | (typeof XAmzTargetDescribeReportDefinitions)[keyof typeof XAmzTargetDescribeReportDefinitions]
  | (string & {});

export const xAmzTargetDescribeReportDefinitionsSchema: EnumSchema<XAmzTargetDescribeReportDefinitions> =
  s.enumOf<XAmzTargetDescribeReportDefinitions>(XAmzTargetDescribeReportDefinitions);
