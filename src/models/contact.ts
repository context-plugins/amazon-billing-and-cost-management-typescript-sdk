import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Contact = {
  /** The name of the contact person or role. */
  name?: string;
  /** The email address of the contact person or role. */
  email?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactSchema: Schema<Contact> = s.object<Contact>(
  {
    name: s.optional(s.string()),
    email: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      email: "Email",
    },
  },
  { additionalProperties: s.json() },
);
