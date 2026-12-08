import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamActionDefinition = {
  /** The Amazon Resource Name (ARN) of the policy to be attached. */
  policyArn: string;
  /** A list of roles to be attached. There must be at least one role. */
  roles?: string[];
  /** A list of groups to be attached. There must be at least one group. */
  groups?: string[];
  /** A list of users to be attached. There must be at least one user. */
  users?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamActionDefinitionSchema: Schema<IamActionDefinition> = s.object<IamActionDefinition>(
  {
    policyArn: s.string(),
    roles: s.optional(s.array(s.string())),
    groups: s.optional(s.array(s.string())),
    users: s.optional(s.array(s.string())),
    _keysMap: {
      policyArn: "PolicyArn",
      roles: "Roles",
      groups: "Groups",
      users: "Users",
    },
  },
  { additionalProperties: s.json() },
);
