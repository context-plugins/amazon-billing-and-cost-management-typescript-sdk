import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoTransferBillingGroupCreationPreferenceSchema,
  type AutoTransferBillingGroupCreationPreference,
} from "./auto-transfer-billing-group-creation-preference.js";

export type GetBillingTransferPreferenceOutput = {
  /** The Amazon Resource Name (ARN) of the billing transfer that the preference applies to. */
  responsibilityTransferArn: string;
  autoBillingTransferBillingGroupCreation: AutoTransferBillingGroupCreationPreference;
  /**
   * The most recent time when the preference was modified. This value is empty if the preference
   * has never been set for the billing transfer.
   */
  lastModifiedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBillingTransferPreferenceOutputSchema: Schema<GetBillingTransferPreferenceOutput> =
  s.object<GetBillingTransferPreferenceOutput>(
    {
      responsibilityTransferArn: s.string(),
      autoBillingTransferBillingGroupCreation: autoTransferBillingGroupCreationPreferenceSchema,
      lastModifiedTime: s.optional(s.int()),
      _keysMap: {
        responsibilityTransferArn: "ResponsibilityTransferArn",
        autoBillingTransferBillingGroupCreation: "AutoBillingTransferBillingGroupCreation",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
