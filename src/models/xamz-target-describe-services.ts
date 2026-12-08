import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeServices = {
  AwsPriceListServiceDescribeServices: "AWSPriceListService.DescribeServices",
} as const;
export type XAmzTargetDescribeServices =
  | (typeof XAmzTargetDescribeServices)[keyof typeof XAmzTargetDescribeServices]
  | (string & {});

export const xAmzTargetDescribeServicesSchema: EnumSchema<XAmzTargetDescribeServices> =
  s.enumOf<XAmzTargetDescribeServices>(XAmzTargetDescribeServices);
