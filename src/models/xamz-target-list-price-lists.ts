import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPriceLists = {
  AwsPriceListServiceListPriceLists: "AWSPriceListService.ListPriceLists",
} as const;
export type XAmzTargetListPriceLists =
  | (typeof XAmzTargetListPriceLists)[keyof typeof XAmzTargetListPriceLists]
  | (string & {});

export const xAmzTargetListPriceListsSchema: EnumSchema<XAmzTargetListPriceLists> =
  s.enumOf<XAmzTargetListPriceLists>(XAmzTargetListPriceLists);
