import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bcmDataExportsValidationExceptionFieldSchema,
  type BcmDataExportsValidationExceptionField,
} from "./bcm-data-exports-validation-exception-field.js";
import {
  reasonAwsCostExplorerServiceExportApiSchema,
  type ReasonAwsCostExplorerServiceExportApi,
} from "./reason-aws-cost-explorer-service-export-api.js";

export type BcmDataExportsValidationExceptionError = {
  message: string;
  /** The reason for the validation exception. */
  reason?: ReasonAwsCostExplorerServiceExportApi;
  /** The list of fields that are invalid. */
  fields?: BcmDataExportsValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDataExportsValidationExceptionErrorSchema: Schema<BcmDataExportsValidationExceptionError> =
  s.object<BcmDataExportsValidationExceptionError>(
    {
      message: s.string(),
      reason: s.optional(s.lazy(() => reasonAwsCostExplorerServiceExportApiSchema)),
      fields: s.optional(s.array(s.lazy(() => bcmDataExportsValidationExceptionFieldSchema))),
      _keysMap: {
        message: "Message",
        reason: "Reason",
        fields: "Fields",
      },
    },
    { additionalProperties: s.json() },
  );
