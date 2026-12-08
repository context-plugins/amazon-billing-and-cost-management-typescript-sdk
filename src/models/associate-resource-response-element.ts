import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { associateResourceErrorSchema, type AssociateResourceError } from "./associate-resource-error.js";

export type AssociateResourceResponseElement = {
  /** The resource ARN that was associated to the custom line item. */
  arn?: string;
  error?: AssociateResourceError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateResourceResponseElementSchema: Schema<AssociateResourceResponseElement> =
  s.object<AssociateResourceResponseElement>(
    {
      arn: s.optional(s.string()),
      error: s.optional(s.lazy(() => associateResourceErrorSchema)),
      _keysMap: {
        arn: "Arn",
        error: "Error",
      },
    },
    { additionalProperties: s.json() },
  );
