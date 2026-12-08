import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contractDetailsSchema, type ContractDetails } from "./contract-details.js";

export type GetContractInformationResponse = {
  /** Exactly one member is set. */
  contract: ContractDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContractInformationResponseSchema: Schema<GetContractInformationResponse> =
  s.object<GetContractInformationResponse>(
    {
      contract: contractDetailsSchema,
    },
    { additionalProperties: s.json() },
  );
