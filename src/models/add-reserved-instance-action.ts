import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddReservedInstanceAction = {
  /**
   * The ID of the Reserved Instance offering to add. For more information, see
   * DescribeReservedInstancesOfferings.
   */
  reservedInstancesOfferingId?: string;
  /** The number of instances to add for this Reserved Instance offering. */
  instanceCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addReservedInstanceActionSchema: Schema<AddReservedInstanceAction> =
  s.object<AddReservedInstanceAction>(
    {
      reservedInstancesOfferingId: s.optional(s.string()),
      instanceCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
