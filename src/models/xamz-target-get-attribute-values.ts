import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAttributeValues = {
  AwsPriceListServiceGetAttributeValues: "AWSPriceListService.GetAttributeValues",
} as const;
export type XAmzTargetGetAttributeValues =
  | (typeof XAmzTargetGetAttributeValues)[keyof typeof XAmzTargetGetAttributeValues]
  | (string & {});

export const xAmzTargetGetAttributeValuesSchema: EnumSchema<XAmzTargetGetAttributeValues> =
  s.enumOf<XAmzTargetGetAttributeValues>(XAmzTargetGetAttributeValues);
