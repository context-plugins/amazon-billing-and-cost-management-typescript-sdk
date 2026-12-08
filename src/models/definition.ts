import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamActionDefinitionSchema, type IamActionDefinition } from "./iam-action-definition.js";
import { scpActionDefinitionSchema, type ScpActionDefinition } from "./scp-action-definition.js";
import { ssmActionDefinitionSchema, type SsmActionDefinition } from "./ssm-action-definition.js";

export type Definition = {
  iamActionDefinition?: IamActionDefinition;
  scpActionDefinition?: ScpActionDefinition;
  ssmActionDefinition?: SsmActionDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const definitionSchema: Schema<Definition> = s.object<Definition>(
  {
    iamActionDefinition: s.optional(s.lazy(() => iamActionDefinitionSchema)),
    scpActionDefinition: s.optional(s.lazy(() => scpActionDefinitionSchema)),
    ssmActionDefinition: s.optional(s.lazy(() => ssmActionDefinitionSchema)),
    _keysMap: {
      iamActionDefinition: "IamActionDefinition",
      scpActionDefinition: "ScpActionDefinition",
      ssmActionDefinition: "SsmActionDefinition",
    },
  },
  { additionalProperties: s.json() },
);
