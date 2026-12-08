import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceS3Location = {
  /** The name of your Amazon S3 bucket that your tax document is located. */
  bucket: string;
  /** The object key of your tax document object in Amazon S3. */
  key: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceS3LocationSchema: Schema<SourceS3Location> = s.object<SourceS3Location>(
  {
    bucket: s.string(),
    key: s.string(),
  },
  { additionalProperties: s.json() },
);
