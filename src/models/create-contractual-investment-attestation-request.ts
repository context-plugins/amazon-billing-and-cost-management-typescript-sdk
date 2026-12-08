import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalRecipientSchema, type AdditionalRecipient } from "./additional-recipient.js";
import { approverDetailsSchema, type ApproverDetails } from "./approver-details.js";
import { attestationDetailsSchema, type AttestationDetails } from "./attestation-details.js";

export type CreateContractualInvestmentAttestationRequest = {
  /** The Amazon Resource Name (ARN) of the contract that contains the investment being attested. */
  contractArn: string;
  /**
   * The identifier of the investment summary being attested. This is the parent to the
   * investmentId.
   */
  investmentSummaryId: string;
  /** The identifier of the investment (outcome) being attested. */
  investmentId: string;
  /**
   * The contract ID from the contract document, located in the top-right corner of the private
   * pricing contract pages. This value confirms that you have access to the contract.
   */
  contractDocumentId: string;
  approverDetails: ApproverDetails;
  /**
   * The date on which the investment is disbursed to the investment accounts. The disbursement date
   * is subject to review timelines.
   */
  investmentDisbursedAt?: string;
  attestationDetails: AttestationDetails;
  /** The email addresses to copy as viewers on the executive approval request. */
  additionalRecipients?: AdditionalRecipient[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If you retry a request that completed successfully using the same client token and parameters,
   * the retry completes without performing any further actions.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContractualInvestmentAttestationRequestSchema: Schema<CreateContractualInvestmentAttestationRequest> =
  s.object<CreateContractualInvestmentAttestationRequest>(
    {
      contractArn: s.string(),
      investmentSummaryId: s.string(),
      investmentId: s.string(),
      contractDocumentId: s.string(),
      approverDetails: approverDetailsSchema,
      investmentDisbursedAt: s.optional(s.string()),
      attestationDetails: attestationDetailsSchema,
      additionalRecipients: s.optional(s.array(s.lazy(() => additionalRecipientSchema))),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
