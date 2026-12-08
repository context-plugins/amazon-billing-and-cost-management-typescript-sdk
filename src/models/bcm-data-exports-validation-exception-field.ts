import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmDataExportsValidationExceptionField = {
  /** The field name where the invalid entry was detected. */
  name: string;
  /** A message with the reason for the validation exception error. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDataExportsValidationExceptionFieldSchema: Schema<BcmDataExportsValidationExceptionField> =
  s.object<BcmDataExportsValidationExceptionField>(
    {
      name: s.string(),
      message: s.string(),
      _keysMap: {
        name: "Name",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
