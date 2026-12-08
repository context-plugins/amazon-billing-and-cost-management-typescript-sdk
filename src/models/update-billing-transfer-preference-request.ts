import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoTransferBillingGroupCreationPreferenceSchema,
  type AutoTransferBillingGroupCreationPreference,
} from "./auto-transfer-billing-group-creation-preference.js";

export type UpdateBillingTransferPreferenceRequest = {
  /** The Amazon Resource Name (ARN) of the billing transfer whose preference you want to set. */
  responsibilityTransferArn: string;
  autoBillingTransferBillingGroupCreation: AutoTransferBillingGroupCreationPreference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillingTransferPreferenceRequestSchema: Schema<UpdateBillingTransferPreferenceRequest> =
  s.object<UpdateBillingTransferPreferenceRequest>(
    {
      responsibilityTransferArn: s.string(),
      autoBillingTransferBillingGroupCreation: autoTransferBillingGroupCreationPreferenceSchema,
      _keysMap: {
        responsibilityTransferArn: "ResponsibilityTransferArn",
        autoBillingTransferBillingGroupCreation: "AutoBillingTransferBillingGroupCreation",
      },
    },
    { additionalProperties: s.json() },
  );
