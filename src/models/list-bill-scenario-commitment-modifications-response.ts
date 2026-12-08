import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billScenarioCommitmentModificationItemSchema,
  type BillScenarioCommitmentModificationItem,
} from "./bill-scenario-commitment-modification-item.js";

export type ListBillScenarioCommitmentModificationsResponse = {
  /** The list of commitment modifications associated with the bill scenario. */
  items?: BillScenarioCommitmentModificationItem[];
  /** A token to retrieve the next page of results, if any. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillScenarioCommitmentModificationsResponseSchema: Schema<ListBillScenarioCommitmentModificationsResponse> =
  s.object<ListBillScenarioCommitmentModificationsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => billScenarioCommitmentModificationItemSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
