import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContractInformationRequest = {
  /** The Amazon Resource Name (ARN) of the contract to retrieve information about. */
  contractArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContractInformationRequestSchema: Schema<GetContractInformationRequest> =
  s.object<GetContractInformationRequest>(
    {
      contractArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
