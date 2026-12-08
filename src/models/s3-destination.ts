import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3OutputConfigurationsSchema, type S3OutputConfigurations } from "./s3-output-configurations.js";

export type S3Destination = {
  /** The name of the Amazon S3 bucket used as the destination of a data export file. */
  s3Bucket: string;
  /**
   * The Amazon Web Services account ID that owns the S3 bucket used as the destination for the data
   * export.
   */
  s3BucketOwner?: string;
  /** The S3 path prefix you want prepended to the name of your data export. */
  s3Prefix: string;
  /** The S3 bucket Region. */
  s3Region: string;
  s3OutputConfigurations: S3OutputConfigurations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationSchema: Schema<S3Destination> = s.object<S3Destination>(
  {
    s3Bucket: s.string(),
    s3BucketOwner: s.optional(s.string()),
    s3Prefix: s.string(),
    s3Region: s.string(),
    s3OutputConfigurations: s3OutputConfigurationsSchema,
    _keysMap: {
      s3Bucket: "S3Bucket",
      s3BucketOwner: "S3BucketOwner",
      s3Prefix: "S3Prefix",
      s3Region: "S3Region",
      s3OutputConfigurations: "S3OutputConfigurations",
    },
  },
  { additionalProperties: s.json() },
);
