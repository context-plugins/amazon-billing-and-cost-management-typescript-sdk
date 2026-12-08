import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ukraineTrnTypeSchema, type UkraineTrnType } from "./ukraine-trn-type.js";

export type UkraineAdditionalInfo = {
  /** The tax registration type. */
  ukraineTrnType: UkraineTrnType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ukraineAdditionalInfoSchema: Schema<UkraineAdditionalInfo> = s.object<UkraineAdditionalInfo>(
  {
    ukraineTrnType: ukraineTrnTypeSchema,
  },
  { additionalProperties: s.json() },
);
