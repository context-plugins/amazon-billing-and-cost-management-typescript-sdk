import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportSchema, type Export } from "./export.js";
import { resourceTagSchema, type ResourceTag } from "./resource-tag.js";

export type CreateExportRequest = {
  export: Export;
  /**
   * An optional list of tags to associate with the specified export. Each tag consists of a key and
   * a value, and each key must be unique for the resource.
   */
  resourceTags?: ResourceTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExportRequestSchema: Schema<CreateExportRequest> = s.object<CreateExportRequest>(
  {
    export: exportSchema,
    resourceTags: s.optional(s.array(s.lazy(() => resourceTagSchema))),
    _keysMap: {
      export: "Export",
      resourceTags: "ResourceTags",
    },
  },
  { additionalProperties: s.json() },
);
