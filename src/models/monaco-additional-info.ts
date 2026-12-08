import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MonacoAdditionalInfo = {
  /** The business number for the company in Monaco. Can be up to 12 alphanumeric characters. */
  businessNumber: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monacoAdditionalInfoSchema: Schema<MonacoAdditionalInfo> = s.object<MonacoAdditionalInfo>(
  {
    businessNumber: s.string(),
  },
  { additionalProperties: s.json() },
);
