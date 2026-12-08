import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPriceListFileUrlRequest = {
  /**
   * The unique identifier that maps to where your Price List files are located. PriceListArn can be
   * obtained from the ListPriceLists response.
   */
  priceListArn: string;
  /**
   * The format that you want to retrieve your Price List files in. The FileFormat can be obtained
   * from the ListPriceLists response.
   */
  fileFormat: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPriceListFileUrlRequestSchema: Schema<GetPriceListFileUrlRequest> =
  s.object<GetPriceListFileUrlRequest>(
    {
      priceListArn: s.string(),
      fileFormat: s.string(),
      _keysMap: {
        priceListArn: "PriceListArn",
        fileFormat: "FileFormat",
      },
    },
    { additionalProperties: s.json() },
  );
