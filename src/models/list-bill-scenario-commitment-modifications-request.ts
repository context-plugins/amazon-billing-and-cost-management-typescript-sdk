import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListBillScenarioCommitmentModificationsRequest = {
  /** The unique identifier of the bill scenario to list commitment modifications for. */
  billScenarioId: string;
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillScenarioCommitmentModificationsRequestSchema: Schema<ListBillScenarioCommitmentModificationsRequest> =
  s.object<ListBillScenarioCommitmentModificationsRequest>(
    {
      billScenarioId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
