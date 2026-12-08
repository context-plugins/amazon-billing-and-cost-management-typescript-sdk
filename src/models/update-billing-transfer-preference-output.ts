import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoTransferBillingGroupCreationPreferenceSchema,
  type AutoTransferBillingGroupCreationPreference,
} from "./auto-transfer-billing-group-creation-preference.js";

export type UpdateBillingTransferPreferenceOutput = {
  /** The Amazon Resource Name (ARN) of the billing transfer that the preference applies to. */
  responsibilityTransferArn: string;
  autoBillingTransferBillingGroupCreation: AutoTransferBillingGroupCreationPreference;
  /** The most recent time when the preference was modified. */
  lastModifiedTime: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillingTransferPreferenceOutputSchema: Schema<UpdateBillingTransferPreferenceOutput> =
  s.object<UpdateBillingTransferPreferenceOutput>(
    {
      responsibilityTransferArn: s.string(),
      autoBillingTransferBillingGroupCreation: autoTransferBillingGroupCreationPreferenceSchema,
      lastModifiedTime: s.int(),
      _keysMap: {
        responsibilityTransferArn: "ResponsibilityTransferArn",
        autoBillingTransferBillingGroupCreation: "AutoBillingTransferBillingGroupCreation",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
