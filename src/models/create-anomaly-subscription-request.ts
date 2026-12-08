import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalySubscriptionSchema, type AnomalySubscription } from "./anomaly-subscription.js";
import { resourceTagSchema, type ResourceTag } from "./resource-tag.js";

export type CreateAnomalySubscriptionRequest = {
  anomalySubscription: AnomalySubscription;
  /**
   * An optional list of tags to associate with the specified AnomalySubscription . You can use
   * resource tags to control access to your subscription using IAM policies. Each tag consists of a
   * key and a value, and each key must be unique for the resource. The following restrictions apply
   * to resource tags: Although the maximum number of array members is 200, you can assign a maximum
   * of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use The
   * maximum length of a key is 128 characters The maximum length of a value is 256 characters Keys
   * and values can only contain alphan
   */
  resourceTags?: ResourceTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAnomalySubscriptionRequestSchema: Schema<CreateAnomalySubscriptionRequest> =
  s.object<CreateAnomalySubscriptionRequest>(
    {
      anomalySubscription: anomalySubscriptionSchema,
      resourceTags: s.optional(s.array(s.lazy(() => resourceTagSchema))),
      _keysMap: {
        anomalySubscription: "AnomalySubscription",
        resourceTags: "ResourceTags",
      },
    },
    { additionalProperties: s.json() },
  );
