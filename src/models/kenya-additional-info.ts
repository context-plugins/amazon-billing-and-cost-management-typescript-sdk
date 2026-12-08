import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { personTypeSchema, type PersonType } from "./person-type.js";

export type KenyaAdditionalInfo = {
  /** The legal person or physical person assigned to this TRN in Kenya. */
  personType: PersonType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kenyaAdditionalInfoSchema: Schema<KenyaAdditionalInfo> = s.object<KenyaAdditionalInfo>(
  {
    personType: personTypeSchema,
  },
  { additionalProperties: s.json() },
);
