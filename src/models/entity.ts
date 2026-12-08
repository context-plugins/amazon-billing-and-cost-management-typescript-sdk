import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingEntitySchema, type BillingEntity } from "./billing-entity.js";

export type Entity = {
  /** The name of the entity that issues the Amazon Web Services invoice. */
  invoicingEntity?: string;
  /**
   * Helps you identify whether your invoices are for Amazon Web Services Marketplace or for
   * purchases of other Amazon Web Services services.
   */
  billingEntity?: BillingEntity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entitySchema: Schema<Entity> = s.object<Entity>(
  {
    invoicingEntity: s.optional(s.string()),
    billingEntity: s.optional(s.lazy(() => billingEntitySchema)),
    _keysMap: {
      invoicingEntity: "InvoicingEntity",
      billingEntity: "BillingEntity",
    },
  },
  { additionalProperties: s.json() },
);
