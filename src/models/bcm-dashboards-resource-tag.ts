import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BcmDashboardsResourceTag = {
  /** The key of the tag to be attached to the dashboard resource. */
  key: string;
  /** The value of the tag to be attached to the dashboard resource. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsResourceTagSchema: Schema<BcmDashboardsResourceTag> =
  s.object<BcmDashboardsResourceTag>(
    {
      key: s.string(),
      value: s.string(),
    },
    { additionalProperties: s.json() },
  );
