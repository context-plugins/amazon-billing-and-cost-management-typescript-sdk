import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateSourceViewsResponse = {
  /** The ARN of the billing view that the source views were disassociated from. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateSourceViewsResponseSchema: Schema<DisassociateSourceViewsResponse> =
  s.object<DisassociateSourceViewsResponse>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
