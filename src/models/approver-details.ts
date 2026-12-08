import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApproverDetails = {
  /**
   * The name of the approver as it appears on the contract. This value can be up to 256 characters.
   */
  name: string;
  /**
   * The title of the approver, such as Chief Financial Officer. This value can be up to 256
   * characters.
   */
  title: string;
  /**
   * The email address of the approver. This value is 3–256 characters and must be a valid email
   * address.
   */
  email: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const approverDetailsSchema: Schema<ApproverDetails> = s.object<ApproverDetails>(
  {
    name: s.string(),
    title: s.string(),
    email: s.string(),
  },
  { additionalProperties: s.json() },
);
