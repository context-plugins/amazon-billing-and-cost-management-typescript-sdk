import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedeemCreditsRequest = {
  /** The promotional credit code to redeem. */
  promoCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redeemCreditsRequestSchema: Schema<RedeemCreditsRequest> = s.object<RedeemCreditsRequest>(
  {
    promoCode: s.string(),
  },
  { additionalProperties: s.json() },
);
