import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invoicingValidationExceptionFieldSchema,
  type InvoicingValidationExceptionField,
} from "./invoicing-validation-exception-field.js";
import {
  reasonAwsCostExplorerServiceInvoiceUnitApiSchema,
  type ReasonAwsCostExplorerServiceInvoiceUnitApi,
} from "./reason-aws-cost-explorer-service-invoice-unit-api.js";

export type InvoicingValidationExceptionError = {
  message?: string;
  /** You don't have sufficient access to perform this action. */
  resourceName?: string;
  /** You don't have sufficient access to perform this action. */
  reason?: ReasonAwsCostExplorerServiceInvoiceUnitApi;
  /** The input fails to satisfy the constraints specified by an Amazon Web Services service. */
  fieldList?: InvoicingValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicingValidationExceptionErrorSchema: Schema<InvoicingValidationExceptionError> =
  s.object<InvoicingValidationExceptionError>(
    {
      message: s.optional(s.string()),
      resourceName: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonAwsCostExplorerServiceInvoiceUnitApiSchema)),
      fieldList: s.optional(s.array(s.lazy(() => invoicingValidationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
