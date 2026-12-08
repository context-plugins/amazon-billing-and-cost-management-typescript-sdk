import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttestationQuantity = {
  /**
   * The number of units being attested, expressed as a decimal string to preserve precision. The
   * value is digits with an optional decimal point and is 1–1000 characters.
   */
  attestationVolume: string;
  /** The unit of the attestation, such as workloads migrated. This value is 1–1000 characters. */
  attestationUnit: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attestationQuantitySchema: Schema<AttestationQuantity> = s.object<AttestationQuantity>(
  {
    attestationVolume: s.string(),
    attestationUnit: s.string(),
  },
  { additionalProperties: s.json() },
);
