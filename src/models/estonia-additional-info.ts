import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EstoniaAdditionalInfo = {
  /**
   * Registry commercial code (RCC) for your TRN in Estonia. This value is an eight-numeric string,
   * such as 12345678.
   */
  registryCommercialCode: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const estoniaAdditionalInfoSchema: Schema<EstoniaAdditionalInfo> = s.object<EstoniaAdditionalInfo>(
  {
    registryCommercialCode: s.string(),
  },
  { additionalProperties: s.json() },
);
