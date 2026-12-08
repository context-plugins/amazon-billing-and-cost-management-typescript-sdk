import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MarketplacePunchOutPreference = {
  /**
   * The URL that buyers are redirected to for approval requests in the procurement portal. This is
   * only supported for Coupa. When provided together with the procurement portal instance endpoint,
   * its host must match the host of that endpoint.
   */
  approvalRequestRedirectUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketplacePunchOutPreferenceSchema: Schema<MarketplacePunchOutPreference> =
  s.object<MarketplacePunchOutPreference>(
    {
      approvalRequestRedirectUrl: s.optional(s.string()),
      _keysMap: {
        approvalRequestRedirectUrl: "ApprovalRequestRedirectUrl",
      },
    },
    { additionalProperties: s.json() },
  );
