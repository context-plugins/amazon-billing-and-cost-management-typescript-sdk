import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetsSubscriberSchema, type BudgetsSubscriber } from "./budgets-subscriber.js";

export type DescribeSubscribersForNotificationResponse = {
  /** A list of subscribers that are associated with a notification. */
  subscribers?: BudgetsSubscriber[];
  /**
   * The pagination token in the service response that indicates the next set of results that you
   * can retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSubscribersForNotificationResponseSchema: Schema<DescribeSubscribersForNotificationResponse> =
  s.object<DescribeSubscribersForNotificationResponse>(
    {
      subscribers: s.optional(s.array(s.lazy(() => budgetsSubscriberSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        subscribers: "Subscribers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
