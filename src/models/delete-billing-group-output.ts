import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBillingGroupOutput = {
  /** The Amazon Resource Name (ARN) of the deleted billing group. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBillingGroupOutputSchema: Schema<DeleteBillingGroupOutput> =
  s.object<DeleteBillingGroupOutput>(
    {
      arn: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
