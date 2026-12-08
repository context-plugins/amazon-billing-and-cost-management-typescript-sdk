import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelContractualInvestmentAttestationRequest = {
  /** The identifier of the investment attestation to cancel. */
  attestationId: string;
  /** The Amazon Resource Name (ARN) of the contract that contains the attested investment. */
  contractArn: string;
  /** The reason for the cancellation. This value can be 1 to 80 characters. */
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelContractualInvestmentAttestationRequestSchema: Schema<CancelContractualInvestmentAttestationRequest> =
  s.object<CancelContractualInvestmentAttestationRequest>(
    {
      attestationId: s.string(),
      contractArn: s.string(),
      reason: s.string(),
    },
    { additionalProperties: s.json() },
  );
