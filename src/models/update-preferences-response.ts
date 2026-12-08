import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memberAccountDiscountVisibilityUpdatePreferencesResponseSchema,
  type MemberAccountDiscountVisibilityUpdatePreferencesResponse,
} from "./member-account-discount-visibility-update-preferences-response.js";
import { preferredCommitmentSchema, type PreferredCommitment } from "./preferred-commitment.js";
import {
  savingsEstimationModeUpdatePreferencesResponseSchema,
  type SavingsEstimationModeUpdatePreferencesResponse,
} from "./savings-estimation-mode-update-preferences-response.js";

export type UpdatePreferencesResponse = {
  /** Shows the status of the "savings estimation mode" preference. */
  savingsEstimationMode?: SavingsEstimationModeUpdatePreferencesResponse;
  /** Shows the status of the "member account discount visibility" preference. */
  memberAccountDiscountVisibility?: MemberAccountDiscountVisibilityUpdatePreferencesResponse;
  preferredCommitment?: PreferredCommitment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePreferencesResponseSchema: Schema<UpdatePreferencesResponse> =
  s.object<UpdatePreferencesResponse>(
    {
      savingsEstimationMode: s.optional(s.lazy(() => savingsEstimationModeUpdatePreferencesResponseSchema)),
      memberAccountDiscountVisibility: s.optional(
        s.lazy(() => memberAccountDiscountVisibilityUpdatePreferencesResponseSchema),
      ),
      preferredCommitment: s.optional(s.lazy(() => preferredCommitmentSchema)),
    },
    { additionalProperties: s.json() },
  );
