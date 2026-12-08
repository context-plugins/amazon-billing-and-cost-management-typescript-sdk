import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPriceListFileUrl = {
  AwsPriceListServiceGetPriceListFileUrl: "AWSPriceListService.GetPriceListFileUrl",
} as const;
export type XAmzTargetGetPriceListFileUrl =
  | (typeof XAmzTargetGetPriceListFileUrl)[keyof typeof XAmzTargetGetPriceListFileUrl]
  | (string & {});

export const xAmzTargetGetPriceListFileUrlSchema: EnumSchema<XAmzTargetGetPriceListFileUrl> =
  s.enumOf<XAmzTargetGetPriceListFileUrl>(XAmzTargetGetPriceListFileUrl);
