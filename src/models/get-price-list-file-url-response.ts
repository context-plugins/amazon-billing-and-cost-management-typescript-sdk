import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPriceListFileUrlResponse = {
  /** The URL to download your Price List file from. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPriceListFileUrlResponseSchema: Schema<GetPriceListFileUrlResponse> =
  s.object<GetPriceListFileUrlResponse>(
    {
      url: s.optional(s.string()),
      _keysMap: {
        url: "Url",
      },
    },
    { additionalProperties: s.json() },
  );
