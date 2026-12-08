import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceReportDefinitionApi = {
  AwsOrigamiServiceGatewayServiceDeleteReportDefinition:
    "AWSOrigamiServiceGatewayService.DeleteReportDefinition",
} as const;
export type XAmzTargetAwsCostExplorerServiceReportDefinitionApi =
  | (typeof XAmzTargetAwsCostExplorerServiceReportDefinitionApi)[keyof typeof XAmzTargetAwsCostExplorerServiceReportDefinitionApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceReportDefinitionApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceReportDefinitionApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceReportDefinitionApi>(
    XAmzTargetAwsCostExplorerServiceReportDefinitionApi,
  );
