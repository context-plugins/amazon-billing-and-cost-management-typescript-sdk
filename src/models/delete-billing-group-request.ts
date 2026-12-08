import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBillingGroupRequest = {
  /** The Amazon Resource Name (ARN) of the billing group that you're deleting. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBillingGroupRequestSchema: Schema<DeleteBillingGroupRequest> =
  s.object<DeleteBillingGroupRequest>(
    {
      arn: s.string(),
      _keysMap: {
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
