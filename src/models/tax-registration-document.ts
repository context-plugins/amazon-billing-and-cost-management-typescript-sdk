import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceS3LocationSchema, type SourceS3Location } from "./source-s3-location.js";
import { taxRegistrationDocFileSchema, type TaxRegistrationDocFile } from "./tax-registration-doc-file.js";

export type TaxRegistrationDocument = {
  s3Location?: SourceS3Location;
  file?: TaxRegistrationDocFile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxRegistrationDocumentSchema: Schema<TaxRegistrationDocument> =
  s.object<TaxRegistrationDocument>(
    {
      s3Location: s.optional(s.lazy(() => sourceS3LocationSchema)),
      file: s.optional(s.lazy(() => taxRegistrationDocFileSchema)),
    },
    { additionalProperties: s.json() },
  );
