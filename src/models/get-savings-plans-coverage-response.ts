import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savingsPlansCoverageSchema, type SavingsPlansCoverage } from "./savings-plans-coverage.js";

export type GetSavingsPlansCoverageResponse = {
  /** The amount of spend that your Savings Plans covered. */
  savingsPlansCoverages: SavingsPlansCoverage[];
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSavingsPlansCoverageResponseSchema: Schema<GetSavingsPlansCoverageResponse> =
  s.object<GetSavingsPlansCoverageResponse>(
    {
      savingsPlansCoverages: s.array(s.lazy(() => savingsPlansCoverageSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        savingsPlansCoverages: "SavingsPlansCoverages",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
