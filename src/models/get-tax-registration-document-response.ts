import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTaxRegistrationDocumentResponse = {
  /** The file path of the Amazon S3 bucket where you want to download your tax document to. */
  destinationFilePath?: string;
  /** The Amazon S3 presigned URL of the tax registration document. */
  presignedS3Url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTaxRegistrationDocumentResponseSchema: Schema<GetTaxRegistrationDocumentResponse> =
  s.object<GetTaxRegistrationDocumentResponse>(
    {
      destinationFilePath: s.optional(s.string()),
      presignedS3Url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
