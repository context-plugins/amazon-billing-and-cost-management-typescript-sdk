import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmDataExportsResourceNotFoundExceptionError = {
  message: string;
  /** The identifier of the resource that was not found. */
  resourceId: string;
  /** The type of the resource that was not found. */
  resourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDataExportsResourceNotFoundExceptionErrorSchema: Schema<BcmDataExportsResourceNotFoundExceptionError> =
  s.object<BcmDataExportsResourceNotFoundExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
      resourceType: s.string(),
      _keysMap: {
        message: "Message",
        resourceId: "ResourceId",
        resourceType: "ResourceType",
      },
    },
    { additionalProperties: s.json() },
  );
