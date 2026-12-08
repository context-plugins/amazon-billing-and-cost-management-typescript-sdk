import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LegalEntity = {
  /**
   * The name of the legal entity as it appears on the contract document. This value can be up to
   * 256 characters.
   */
  legalEntityName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const legalEntitySchema: Schema<LegalEntity> = s.object<LegalEntity>(
  {
    legalEntityName: s.string(),
  },
  { additionalProperties: s.json() },
);
