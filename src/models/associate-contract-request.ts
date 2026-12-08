import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateContractRequest = {
  /** The Amazon Resource Name (ARN) of the contract to associate with your account. */
  contractArn: string;
  /**
   * The contract ID from the contract document. It can be found in the top right corner of your
   * contract's pages. This value confirms that you have access to the contract you are associating.
   */
  contractDocumentId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateContractRequestSchema: Schema<AssociateContractRequest> =
  s.object<AssociateContractRequest>(
    {
      contractArn: s.string(),
      contractDocumentId: s.string(),
    },
    { additionalProperties: s.json() },
  );
