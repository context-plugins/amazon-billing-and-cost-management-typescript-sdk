import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addReservedInstanceActionSchema,
  type AddReservedInstanceAction,
} from "./add-reserved-instance-action.js";
import { addSavingsPlanActionSchema, type AddSavingsPlanAction } from "./add-savings-plan-action.js";
import {
  negateReservedInstanceActionSchema,
  type NegateReservedInstanceAction,
} from "./negate-reserved-instance-action.js";
import { negateSavingsPlanActionSchema, type NegateSavingsPlanAction } from "./negate-savings-plan-action.js";

/** Exactly one member is set. */
export type BillScenarioCommitmentModificationAction = {
  addReservedInstanceAction?: AddReservedInstanceAction;
  addSavingsPlanAction?: AddSavingsPlanAction;
  negateReservedInstanceAction?: NegateReservedInstanceAction;
  negateSavingsPlanAction?: NegateSavingsPlanAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billScenarioCommitmentModificationActionSchema: Schema<BillScenarioCommitmentModificationAction> =
  s.object<BillScenarioCommitmentModificationAction>(
    {
      addReservedInstanceAction: s.optional(s.lazy(() => addReservedInstanceActionSchema)),
      addSavingsPlanAction: s.optional(s.lazy(() => addSavingsPlanActionSchema)),
      negateReservedInstanceAction: s.optional(s.lazy(() => negateReservedInstanceActionSchema)),
      negateSavingsPlanAction: s.optional(s.lazy(() => negateSavingsPlanActionSchema)),
    },
    { additionalProperties: s.json() },
  );
