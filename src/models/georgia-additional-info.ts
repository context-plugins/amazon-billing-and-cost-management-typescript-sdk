import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  personTypeGeorgiaAdditionalInfoSchema,
  type PersonTypeGeorgiaAdditionalInfo,
} from "./person-type-georgia-additional-info.js";

export type GeorgiaAdditionalInfo = {
  /** The legal person or physical person assigned to this TRN in Georgia. */
  personType: PersonTypeGeorgiaAdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const georgiaAdditionalInfoSchema: Schema<GeorgiaAdditionalInfo> = s.object<GeorgiaAdditionalInfo>(
  {
    personType: personTypeGeorgiaAdditionalInfoSchema,
  },
  { additionalProperties: s.json() },
);
