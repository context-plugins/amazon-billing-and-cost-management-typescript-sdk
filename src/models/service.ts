import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Service = {
  /** The code for the Amazon Web Services service. */
  serviceCode: string;
  /** The attributes that are available for this service. */
  attributeNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceSchema: Schema<Service> = s.object<Service>(
  {
    serviceCode: s.string(),
    attributeNames: s.optional(s.array(s.string())),
    _keysMap: {
      serviceCode: "ServiceCode",
      attributeNames: "AttributeNames",
    },
  },
  { additionalProperties: s.json() },
);
