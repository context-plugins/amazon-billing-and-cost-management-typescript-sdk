import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compressionSchema, type Compression } from "./compression.js";
import { formatSchema, type Format } from "./format.js";
import { outputTypeSchema, type OutputType } from "./output-type.js";
import { overwriteSchema, type Overwrite } from "./overwrite.js";

export type S3OutputConfigurations = {
  /** The output type for the data export. */
  outputType: OutputType;
  /** The file format for the data export. */
  format: Format;
  /** The compression type for the data export. */
  compression: Compression;
  /**
   * The rule to follow when generating a version of the data export file. You have the choice to
   * overwrite the previous version or to be delivered in addition to the previous versions.
   * Overwriting exports can save on Amazon S3 storage costs. Creating new export versions allows
   * you to track the changes in cost and usage data over time.
   */
  overwrite: Overwrite;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3OutputConfigurationsSchema: Schema<S3OutputConfigurations> = s.object<S3OutputConfigurations>(
  {
    outputType: outputTypeSchema,
    format: formatSchema,
    compression: compressionSchema,
    overwrite: overwriteSchema,
    _keysMap: {
      outputType: "OutputType",
      format: "Format",
      compression: "Compression",
      overwrite: "Overwrite",
    },
  },
  { additionalProperties: s.json() },
);
