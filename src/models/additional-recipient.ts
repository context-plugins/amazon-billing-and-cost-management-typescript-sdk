import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdditionalRecipient = {
  /**
   * The email address of the recipient. This value is 3–256 characters and must be a valid email
   * address.
   */
  email: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const additionalRecipientSchema: Schema<AdditionalRecipient> = s.object<AdditionalRecipient>(
  {
    email: s.string(),
  },
  { additionalProperties: s.json() },
);
