import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billScenarioUsageModificationItemSchema,
  type BillScenarioUsageModificationItem,
} from "./bill-scenario-usage-modification-item.js";

export type ListBillScenarioUsageModificationsResponse = {
  /** The list of usage modifications associated with the bill scenario. */
  items?: BillScenarioUsageModificationItem[];
  /** A token to retrieve the next page of results, if any. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillScenarioUsageModificationsResponseSchema: Schema<ListBillScenarioUsageModificationsResponse> =
  s.object<ListBillScenarioUsageModificationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => billScenarioUsageModificationItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
