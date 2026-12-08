import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateSubscriber = {
  AwsBudgetServiceGatewayUpdateSubscriber: "AWSBudgetServiceGateway.UpdateSubscriber",
} as const;
export type XAmzTargetUpdateSubscriber =
  | (typeof XAmzTargetUpdateSubscriber)[keyof typeof XAmzTargetUpdateSubscriber]
  | (string & {});

export const xAmzTargetUpdateSubscriberSchema: EnumSchema<XAmzTargetUpdateSubscriber> =
  s.enumOf<XAmzTargetUpdateSubscriber>(XAmzTargetUpdateSubscriber);
