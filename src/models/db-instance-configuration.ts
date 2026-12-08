import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbInstanceConfiguration = {
  /** The DB instance class of the DB instance. */
  dbInstanceClass?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbInstanceConfigurationSchema: Schema<DbInstanceConfiguration> =
  s.object<DbInstanceConfiguration>(
    {
      dbInstanceClass: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
