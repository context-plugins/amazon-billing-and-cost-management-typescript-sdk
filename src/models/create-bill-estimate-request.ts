import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateBillEstimateRequest = {
  /** The ID of the Bill Scenario for which you want to create a Bill estimate. */
  billScenarioId: string;
  /** The name of the Bill estimate that will be created. Names must be unique for an account. */
  name: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /**
   * An optional list of tags to associate with the specified BillEstimate. You can use resource
   * tags to control access to your BillEstimate using IAM policies. Each tag consists of a key and
   * a value, and each key must be unique for the resource. The following restrictions apply to
   * resource tags: Although the maximum number of array members is 200, you can assign a maximum of
   * 50 user-tags to one resource. The remaining are reserved for Amazon Web Services. The maximum
   * length of a key is 128 characters. The maximum length of a value is 256 characters. Keys and
   * values can only contain alphanumeric ch
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBillEstimateRequestSchema: Schema<CreateBillEstimateRequest> =
  s.object<CreateBillEstimateRequest>(
    {
      billScenarioId: s.string(),
      name: s.string(),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
