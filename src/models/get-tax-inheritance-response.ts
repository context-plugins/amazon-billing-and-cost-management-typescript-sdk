import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { heritageStatusSchema, type HeritageStatus } from "./heritage-status.js";

export type GetTaxInheritanceResponse = {
  /** The tax inheritance status. */
  heritageStatus?: HeritageStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTaxInheritanceResponseSchema: Schema<GetTaxInheritanceResponse> =
  s.object<GetTaxInheritanceResponse>(
    {
      heritageStatus: s.optional(s.lazy(() => heritageStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
