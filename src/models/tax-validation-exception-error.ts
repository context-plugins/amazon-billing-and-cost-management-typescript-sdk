import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeMalformedTokenSchema, type ErrorCodeMalformedToken } from "./error-code-malformed-token.js";
import {
  taxValidationExceptionFieldSchema,
  type TaxValidationExceptionField,
} from "./tax-validation-exception-field.js";

export type TaxValidationExceptionError = {
  message: string;
  /** 400 */
  errorCode: ErrorCodeMalformedToken;
  /** 400 */
  fieldList?: TaxValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxValidationExceptionErrorSchema: Schema<TaxValidationExceptionError> =
  s.object<TaxValidationExceptionError>(
    {
      message: s.string(),
      errorCode: errorCodeMalformedTokenSchema,
      fieldList: s.optional(s.array(s.lazy(() => taxValidationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
