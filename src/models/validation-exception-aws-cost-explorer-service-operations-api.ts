import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonOtherSchema, type ReasonOther } from "./reason-other.js";
import {
  validationExceptionFieldSchema,
  type ValidationExceptionField,
} from "./validation-exception-field.js";

export type ValidationExceptionAwsCostExplorerServiceOperationsApi = {
  message: string;
  /** The input fails to satisfy the constraints specified by an Amazon Web Services service. */
  reason: ReasonOther;
  /** The input fails to satisfy the constraints specified by an Amazon Web Services service. */
  fieldList?: ValidationExceptionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationExceptionAwsCostExplorerServiceOperationsApiSchema: Schema<ValidationExceptionAwsCostExplorerServiceOperationsApi> =
  s.object<ValidationExceptionAwsCostExplorerServiceOperationsApi>(
    {
      message: s.string(),
      reason: reasonOtherSchema,
      fieldList: s.optional(s.array(s.lazy(() => validationExceptionFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
