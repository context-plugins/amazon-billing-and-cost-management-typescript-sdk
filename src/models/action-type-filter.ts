import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ActionTypeFilter = {
  Rightsize: "Rightsize",
  Stop: "Stop",
  Upgrade: "Upgrade",
  PurchaseSavingsPlans: "PurchaseSavingsPlans",
  PurchaseReservedInstances: "PurchaseReservedInstances",
  MigrateToGraviton: "MigrateToGraviton",
  Delete: "Delete",
  ScaleIn: "ScaleIn",
} as const;
export type ActionTypeFilter = (typeof ActionTypeFilter)[keyof typeof ActionTypeFilter] | (string & {});

export const actionTypeFilterSchema: EnumSchema<ActionTypeFilter> =
  s.enumOf<ActionTypeFilter>(ActionTypeFilter);
