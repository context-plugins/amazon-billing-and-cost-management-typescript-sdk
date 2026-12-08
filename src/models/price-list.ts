import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PriceList = {
  /**
   * The unique identifier that maps to where your Price List files are located. PriceListArn can be
   * obtained from the ListPriceList response.
   */
  priceListArn?: string;
  /**
   * This is used to filter the Price List by Amazon Web Services Region. For example, to get the
   * price list only for the US East (N. Virginia) Region, use us-east-1. If nothing is specified,
   * you retrieve price lists for all applicable Regions. The available RegionCode list can be
   * retrieved from GetAttributeValues API.
   */
  regionCode?: string;
  /**
   * The three alphabetical character ISO-4217 currency code the Price List files are denominated
   * in.
   */
  currencyCode?: string;
  /**
   * The format you want to retrieve your Price List files. The FileFormat can be obtained from the
   * ListPriceList response.
   */
  fileFormats?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceListSchema: Schema<PriceList> = s.object<PriceList>(
  {
    priceListArn: s.optional(s.string()),
    regionCode: s.optional(s.string()),
    currencyCode: s.optional(s.string()),
    fileFormats: s.optional(s.array(s.string())),
    _keysMap: {
      priceListArn: "PriceListArn",
      regionCode: "RegionCode",
      currencyCode: "CurrencyCode",
      fileFormats: "FileFormats",
    },
  },
  { additionalProperties: s.json() },
);
