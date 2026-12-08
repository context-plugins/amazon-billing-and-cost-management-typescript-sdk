import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateSourceViewsRequest = {
  /** The Amazon Resource Name (ARN) of the billing view to associate source views with. */
  arn: string;
  /** A list of ARNs of the source billing views to associate. */
  sourceViews: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateSourceViewsRequestSchema: Schema<AssociateSourceViewsRequest> =
  s.object<AssociateSourceViewsRequest>(
    {
      arn: s.string(),
      sourceViews: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
