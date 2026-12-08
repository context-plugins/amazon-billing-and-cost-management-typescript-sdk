import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invoicingValidationExceptionFieldSchema,
  type InvoicingValidationExceptionField,
} from "./invoicing-validation-exception-field.js";
import { reasonNonMemberPresentSchema, type ReasonNonMemberPresent } from "./reason-non-member-present.js";

export type InvoicingValidationExceptionErrorAwsCostExplorerServiceOperationsApi = {
  message?: string;
  /** You don't have sufficient access to perform this action. */
  resourceName?: string;
  /** You don't have sufficient access to perform this action. */
  reason?: ReasonNonMemberPresent;
  /** The input fails to satisfy the constraints specified by an Amazon Web Services service. */
  fieldList?: InvoicingValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicingValidationExceptionErrorAwsCostExplorerServiceOperationsApiSchema: Schema<InvoicingValidationExceptionErrorAwsCostExplorerServiceOperationsApi> =
  s.object<InvoicingValidationExceptionErrorAwsCostExplorerServiceOperationsApi>(
    {
      message: s.optional(s.string()),
      resourceName: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonNonMemberPresentSchema)),
      fieldList: s.optional(s.array(s.lazy(() => invoicingValidationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
