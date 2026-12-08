import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NegateReservedInstanceAction = {
  /** The ID of the Reserved Instance to remove. */
  reservedInstancesId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const negateReservedInstanceActionSchema: Schema<NegateReservedInstanceAction> =
  s.object<NegateReservedInstanceAction>(
    {
      reservedInstancesId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
