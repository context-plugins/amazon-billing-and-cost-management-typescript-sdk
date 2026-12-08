import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeGroupDefinitionSchema, type TypeGroupDefinition } from "./type-group-definition.js";

export type GroupDefinitionAwsCostExplorerServiceOperationsApi = {
  /** The string that represents the type of group. */
  type?: TypeGroupDefinition;
  /** The string that represents a key for a specified group. */
  key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupDefinitionAwsCostExplorerServiceOperationsApiSchema: Schema<GroupDefinitionAwsCostExplorerServiceOperationsApi> =
  s.object<GroupDefinitionAwsCostExplorerServiceOperationsApi>(
    {
      type: s.optional(s.lazy(() => typeGroupDefinitionSchema)),
      key: s.optional(s.string()),
      _keysMap: {
        type: "Type",
        key: "Key",
      },
    },
    { additionalProperties: s.json() },
  );
