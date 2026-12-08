import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associationStatusSchema, type AssociationStatus } from "./association-status.js";
import { contractTypeSchema, type ContractType } from "./contract-type.js";
import { intervalSchema, type Interval } from "./interval.js";

export type ContractSummary = {
  /**
   * The Amazon Resource Name (ARN) of the contract. Pass this value to operations such as
   * GetContractInformation, ListContractualInvestmentSummaries, and AssociateContract.
   */
  contractArn: string;
  contractTerm: Interval;
  /**
   * The classification of the contract. Valid values are Cross-Service, Service-Specific, and
   * Other. Cross-Service applies across multiple Amazon Web Services services. Service-Specific
   * applies to a specific Amazon Web Services service. Other applies to other arrangements.
   */
  contractType?: ContractType;
  /**
   * Indicates whether the contract is currently associated with your account. Valid values are
   * ASSOCIATED and NOT_ASSOCIATED. ASSOCIATED means the contract is associated with your account.
   * NOT_ASSOCIATED means the contract is not associated with your account.
   */
  associationStatus: AssociationStatus;
  /** The time when the contract was last associated with your account. */
  lastUpdatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contractSummarySchema: Schema<ContractSummary> = s.object<ContractSummary>(
  {
    contractArn: s.string(),
    contractTerm: intervalSchema,
    contractType: s.optional(s.lazy(() => contractTypeSchema)),
    associationStatus: associationStatusSchema,
    lastUpdatedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
