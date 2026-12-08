import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StringSearch = {
  /**
   * The type of search operation to perform on the string value. Determines how the search value is
   * matched against the target field.
   *
   * @default "STARTS_WITH"
   */
  searchOption?: "STARTS_WITH";
  /**
   * The string value to use in the search operation. This value is compared against the target
   * field using the specified search option.
   */
  searchValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stringSearchSchema: Schema<StringSearch> = s.object<StringSearch>(
  {
    searchOption: s.defaulted(s.literal("STARTS_WITH"), "STARTS_WITH"),
    searchValue: s.string(),
  },
  { additionalProperties: s.json() },
);
