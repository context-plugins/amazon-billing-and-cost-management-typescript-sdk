import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memberAccountDiscountVisibilityUpdatePreferencesRequestSchema,
  type MemberAccountDiscountVisibilityUpdatePreferencesRequest,
} from "./member-account-discount-visibility-update-preferences-request.js";
import { preferredCommitmentSchema, type PreferredCommitment } from "./preferred-commitment.js";
import {
  savingsEstimationModeUpdatePreferencesRequestSchema,
  type SavingsEstimationModeUpdatePreferencesRequest,
} from "./savings-estimation-mode-update-preferences-request.js";

export type UpdatePreferencesRequest = {
  /** Sets the "savings estimation mode" preference. */
  savingsEstimationMode?: SavingsEstimationModeUpdatePreferencesRequest;
  /** Sets the "member account discount visibility" preference. */
  memberAccountDiscountVisibility?: MemberAccountDiscountVisibilityUpdatePreferencesRequest;
  preferredCommitment?: PreferredCommitment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePreferencesRequestSchema: Schema<UpdatePreferencesRequest> =
  s.object<UpdatePreferencesRequest>(
    {
      savingsEstimationMode: s.optional(s.lazy(() => savingsEstimationModeUpdatePreferencesRequestSchema)),
      memberAccountDiscountVisibility: s.optional(
        s.lazy(() => memberAccountDiscountVisibilityUpdatePreferencesRequestSchema),
      ),
      preferredCommitment: s.optional(s.lazy(() => preferredCommitmentSchema)),
    },
    { additionalProperties: s.json() },
  );
