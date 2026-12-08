import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountSchema, type Amount } from "./amount.js";
import { attestationStatusSchema, type AttestationStatus } from "./attestation-status.js";
import { investmentDistributionSchema, type InvestmentDistribution } from "./investment-distribution.js";

export type InvestmentAttestation = {
  /**
   * The identifier of the attestation. This value is returned by
   * CreateContractualInvestmentAttestation and is used to cancel the attestation with
   * CancelContractualInvestmentAttestation. This value is 1–36 characters.
   */
  attestationId: string;
  /**
   * The name of the investment summary that contains the attested outcome. This value is 1–400
   * characters.
   */
  investmentName: string;
  /** The description of the attested outcome. This value is 1–2048 characters. */
  outcomeDescription: string;
  /**
   * The identifier of the investment summary that was attested, as returned by
   * ListContractualInvestmentSummaries.
   */
  investmentSummaryId: string;
  /**
   * The identifier of the investment that was attested, as returned by ListContractualInvestments.
   */
  investmentId: string;
  /** The date on which the attestation was submitted. */
  attestedAt: string;
  /** The date on which the attestation was last updated. */
  updatedAt: string;
  /**
   * The current status of the attestation. Valid values are PENDING_REVIEW,
   * PENDING_C_LEVEL_APPROVAL, PENDING_CANCELLATION, REJECTED, CANCELLED, and DISBURSED. The values
   * DISBURSED, REJECTED, and CANCELLED are terminal. The other values indicate the attestation is
   * still in progress.
   */
  attestationStatus: AttestationStatus;
  /**
   * The start date on which the investment is disbursed to the investment accounts. This is not the
   * same as the time of disbursement, but reflects the date you submitted with the attestation.
   */
  investmentDisbursedAt?: string;
  attestedValue?: Amount;
  /**
   * The distribution of the attested investment across the eligible investment accounts. The list
   * contains at most 200 distributions.
   */
  investmentDistributions?: InvestmentDistribution[];
  /**
   * The reasons the attestation was rejected. This value is present only when attestationStatus is
   * REJECTED. The list contains at most 30 reasons.
   */
  rejectionReasons?: string[];
  /**
   * Indicates whether the attestation can be canceled with CancelContractualInvestmentAttestation.
   */
  isCancellable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investmentAttestationSchema: Schema<InvestmentAttestation> = s.object<InvestmentAttestation>(
  {
    attestationId: s.string(),
    investmentName: s.string(),
    outcomeDescription: s.string(),
    investmentSummaryId: s.string(),
    investmentId: s.string(),
    attestedAt: s.string(),
    updatedAt: s.string(),
    attestationStatus: attestationStatusSchema,
    investmentDisbursedAt: s.optional(s.string()),
    attestedValue: s.optional(s.lazy(() => amountSchema)),
    investmentDistributions: s.optional(s.array(s.lazy(() => investmentDistributionSchema))),
    rejectionReasons: s.optional(s.array(s.string())),
    isCancellable: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
