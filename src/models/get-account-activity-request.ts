import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageCodeSchema, type LanguageCode } from "./language-code.js";

export type GetAccountActivityRequest = {
  /** A unique identifier that identifies the activity. */
  activityId: string;
  /** The language code used to return translated title and description fields. */
  languageCode?: LanguageCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccountActivityRequestSchema: Schema<GetAccountActivityRequest> =
  s.object<GetAccountActivityRequest>(
    {
      activityId: s.string(),
      languageCode: s.optional(s.lazy(() => languageCodeSchema)),
    },
    { additionalProperties: s.json() },
  );
