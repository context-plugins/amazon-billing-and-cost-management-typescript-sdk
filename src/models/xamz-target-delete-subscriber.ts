import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteSubscriber = {
  AwsBudgetServiceGatewayDeleteSubscriber: "AWSBudgetServiceGateway.DeleteSubscriber",
} as const;
export type XAmzTargetDeleteSubscriber =
  | (typeof XAmzTargetDeleteSubscriber)[keyof typeof XAmzTargetDeleteSubscriber]
  | (string & {});

export const xAmzTargetDeleteSubscriberSchema: EnumSchema<XAmzTargetDeleteSubscriber> =
  s.enumOf<XAmzTargetDeleteSubscriber>(XAmzTargetDeleteSubscriber);
