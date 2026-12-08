import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingViewElementSchema, type BillingViewElement } from "./billing-view-element.js";

export type GetBillingViewResponse = {
  billingView: BillingViewElement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBillingViewResponseSchema: Schema<GetBillingViewResponse> = s.object<GetBillingViewResponse>(
  {
    billingView: billingViewElementSchema,
  },
  { additionalProperties: s.json() },
);
