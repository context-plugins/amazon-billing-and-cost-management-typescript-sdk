import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderSchema, type Order } from "./order.js";

export type OrderBy = {
  /** Sorts by dimension values. */
  dimension?: string;
  /** The order that's used to sort the data. */
  order?: Order;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderBySchema: Schema<OrderBy> = s.object<OrderBy>(
  {
    dimension: s.optional(s.string()),
    order: s.optional(s.lazy(() => orderSchema)),
  },
  { additionalProperties: s.json() },
);
