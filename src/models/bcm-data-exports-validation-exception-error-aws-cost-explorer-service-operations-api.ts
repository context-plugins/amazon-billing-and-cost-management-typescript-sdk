import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bcmDataExportsValidationExceptionFieldSchema,
  type BcmDataExportsValidationExceptionField,
} from "./bcm-data-exports-validation-exception-field.js";
import { reasonUnknownOperationSchema, type ReasonUnknownOperation } from "./reason-unknown-operation.js";

export type BcmDataExportsValidationExceptionErrorAwsCostExplorerServiceOperationsApi = {
  message: string;
  /** The reason for the validation exception. */
  reason?: ReasonUnknownOperation;
  /** The list of fields that are invalid. */
  fields?: BcmDataExportsValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDataExportsValidationExceptionErrorAwsCostExplorerServiceOperationsApiSchema: Schema<BcmDataExportsValidationExceptionErrorAwsCostExplorerServiceOperationsApi> =
  s.object<BcmDataExportsValidationExceptionErrorAwsCostExplorerServiceOperationsApi>(
    {
      message: s.string(),
      reason: s.optional(s.lazy(() => reasonUnknownOperationSchema)),
      fields: s.optional(s.array(s.lazy(() => bcmDataExportsValidationExceptionFieldSchema))),
      _keysMap: {
        message: "Message",
        reason: "Reason",
        fields: "Fields",
      },
    },
    { additionalProperties: s.json() },
  );
