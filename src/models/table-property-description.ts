import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TablePropertyDescription = {
  /** The name of the table. */
  name?: string;
  /** The valid values for the table. */
  validValues?: string[];
  /** The default value for the table. */
  defaultValue?: string;
  /** The description for the table. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tablePropertyDescriptionSchema: Schema<TablePropertyDescription> =
  s.object<TablePropertyDescription>(
    {
      name: s.optional(s.string()),
      validValues: s.optional(s.array(s.string())),
      defaultValue: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        validValues: "ValidValues",
        defaultValue: "DefaultValue",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
