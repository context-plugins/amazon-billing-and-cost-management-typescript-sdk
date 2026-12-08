import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetProducts = {
  AwsPriceListServiceGetProducts: "AWSPriceListService.GetProducts",
} as const;
export type XAmzTargetGetProducts =
  | (typeof XAmzTargetGetProducts)[keyof typeof XAmzTargetGetProducts]
  | (string & {});

export const xAmzTargetGetProductsSchema: EnumSchema<XAmzTargetGetProducts> =
  s.enumOf<XAmzTargetGetProducts>(XAmzTargetGetProducts);
