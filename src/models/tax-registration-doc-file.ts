import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaxRegistrationDocFile = {
  /** The tax registration document name. */
  fileName: string;
  /** The tax registration document content. */
  fileContent: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taxRegistrationDocFileSchema: Schema<TaxRegistrationDocFile> = s.object<TaxRegistrationDocFile>(
  {
    fileName: s.string(),
    fileContent: s.string(),
  },
  { additionalProperties: s.json() },
);
