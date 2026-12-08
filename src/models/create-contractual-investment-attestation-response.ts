import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateContractualInvestmentAttestationResponse = {
  /** The identifier of the submitted attestation. */
  attestationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContractualInvestmentAttestationResponseSchema: Schema<CreateContractualInvestmentAttestationResponse> =
  s.object<CreateContractualInvestmentAttestationResponse>(
    {
      attestationId: s.string(),
    },
    { additionalProperties: s.json() },
  );
