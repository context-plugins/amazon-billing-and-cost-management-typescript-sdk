import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PresentationObject = {
  /**
   * The service under which the custom line item charges will be presented. Must be a string
   * between 1 and 128 characters matching the pattern "^[a-zA-Z0-9]+$".
   */
  service: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const presentationObjectSchema: Schema<PresentationObject> = s.object<PresentationObject>(
  {
    service: s.string(),
    _keysMap: {
      service: "Service",
    },
  },
  { additionalProperties: s.json() },
);
