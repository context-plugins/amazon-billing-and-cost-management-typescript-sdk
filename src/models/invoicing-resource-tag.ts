import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvoicingResourceTag = {
  /** The object key of your of your resource tag. */
  key: string;
  /** The specific value of the resource tag. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicingResourceTagSchema: Schema<InvoicingResourceTag> = s.object<InvoicingResourceTag>(
  {
    key: s.string(),
    value: s.string(),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
