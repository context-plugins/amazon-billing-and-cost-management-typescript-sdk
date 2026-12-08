import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DestinationS3Location = {
  /** The name of your Amazon S3 bucket that you specify to download your tax documents to. */
  bucket: string;
  /** The Amazon S3 object prefix that you specify for your tax document file. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationS3LocationSchema: Schema<DestinationS3Location> = s.object<DestinationS3Location>(
  {
    bucket: s.string(),
    prefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
