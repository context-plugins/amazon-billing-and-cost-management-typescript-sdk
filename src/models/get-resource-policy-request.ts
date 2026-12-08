import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourcePolicyRequest = {
  /**
   * The Amazon Resource Name (ARN) of the billing view resource to which the policy is attached to.
   */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePolicyRequestSchema: Schema<GetResourcePolicyRequest> =
  s.object<GetResourcePolicyRequest>(
    {
      resourceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
