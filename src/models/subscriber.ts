import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";
import { typeSchema, type Type } from "./type.js";

export type Subscriber = {
  /** The email address or SNS Amazon Resource Name (ARN). This depends on the Type. */
  address?: string;
  /** The notification delivery channel. */
  type?: Type;
  /** Indicates if the subscriber accepts the notifications. */
  status?: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriberSchema: Schema<Subscriber> = s.object<Subscriber>(
  {
    address: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeSchema)),
    status: s.optional(s.lazy(() => statusSchema)),
    _keysMap: {
      address: "Address",
      type: "Type",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
