import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateContractRequest = {
  /** The Amazon Resource Name (ARN) of the contract to disassociate from your account. */
  contractArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateContractRequestSchema: Schema<DisassociateContractRequest> =
  s.object<DisassociateContractRequest>(
    {
      contractArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
