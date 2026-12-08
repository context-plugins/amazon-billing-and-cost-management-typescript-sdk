import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memberAccountDiscountVisibilitySchema,
  type MemberAccountDiscountVisibility,
} from "./member-account-discount-visibility.js";
import { preferredCommitmentSchema, type PreferredCommitment } from "./preferred-commitment.js";
import { savingsEstimationModeSchema, type SavingsEstimationMode } from "./savings-estimation-mode.js";

export type GetPreferencesResponse = {
  /** Retrieves the status of the "savings estimation mode" preference. */
  savingsEstimationMode?: SavingsEstimationMode;
  /** Retrieves the status of the "member account discount visibility" preference. */
  memberAccountDiscountVisibility?: MemberAccountDiscountVisibility;
  preferredCommitment?: PreferredCommitment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPreferencesResponseSchema: Schema<GetPreferencesResponse> = s.object<GetPreferencesResponse>(
  {
    savingsEstimationMode: s.optional(s.lazy(() => savingsEstimationModeSchema)),
    memberAccountDiscountVisibility: s.optional(s.lazy(() => memberAccountDiscountVisibilitySchema)),
    preferredCommitment: s.optional(s.lazy(() => preferredCommitmentSchema)),
  },
  { additionalProperties: s.json() },
);
