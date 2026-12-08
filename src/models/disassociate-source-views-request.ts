import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateSourceViewsRequest = {
  /** The Amazon Resource Name (ARN) of the billing view to disassociate source views from. */
  arn: string;
  /** A list of ARNs of the source billing views to disassociate. */
  sourceViews: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateSourceViewsRequestSchema: Schema<DisassociateSourceViewsRequest> =
  s.object<DisassociateSourceViewsRequest>(
    {
      arn: s.string(),
      sourceViews: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
