import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contractRestrictionSchema, type ContractRestriction } from "./contract-restriction.js";
import { intervalSchema, type Interval } from "./interval.js";
import { legalEntitySchema, type LegalEntity } from "./legal-entity.js";

export type PrivatePricingAddendum = {
  /** The Amazon Resource Name (ARN) of the private pricing addendum. */
  contractArn: string;
  contractTerm: Interval;
  /**
   * The payer accounts that are eligible under the private pricing addendum. The list contains at
   * most 100 account IDs.
   */
  eligiblePayerAccounts: string[];
  /**
   * The accounts that are eligible to receive investments under the private pricing addendum. An
   * InvestmentDistribution must target one of these accounts. The list contains at most 100 account
   * IDs.
   */
  investmentAccounts: string[];
  /**
   * The legal entities on the private pricing addendum. The list contains at most 10 legal
   * entities.
   */
  legalEntities: LegalEntity[];
  /**
   * The restrictions that limit the self-service actions you can take on the private pricing
   * addendum. An empty or absent value indicates that no restrictions apply. The list contains at
   * most 10 restrictions.
   */
  contractRestrictions?: ContractRestriction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privatePricingAddendumSchema: Schema<PrivatePricingAddendum> = s.object<PrivatePricingAddendum>(
  {
    contractArn: s.string(),
    contractTerm: intervalSchema,
    eligiblePayerAccounts: s.array(s.string()),
    investmentAccounts: s.array(s.string()),
    legalEntities: s.array(s.lazy(() => legalEntitySchema)),
    contractRestrictions: s.optional(s.array(s.lazy(() => contractRestrictionSchema))),
  },
  { additionalProperties: s.json() },
);
