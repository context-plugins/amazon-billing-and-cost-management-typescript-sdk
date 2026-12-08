import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billScenarioSummarySchema, type BillScenarioSummary } from "./bill-scenario-summary.js";

export type ListBillScenariosResponse = {
  /** The list of bill scenarios for the account. */
  items?: BillScenarioSummary[];
  /** A token to retrieve the next page of results, if any. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillScenariosResponseSchema: Schema<ListBillScenariosResponse> =
  s.object<ListBillScenariosResponse>(
    {
      items: s.optional(s.array(s.lazy(() => billScenarioSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
