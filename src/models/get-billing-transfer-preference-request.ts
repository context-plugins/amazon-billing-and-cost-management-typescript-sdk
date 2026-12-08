import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBillingTransferPreferenceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the billing transfer whose preference you want to retrieve.
   */
  responsibilityTransferArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBillingTransferPreferenceRequestSchema: Schema<GetBillingTransferPreferenceRequest> =
  s.object<GetBillingTransferPreferenceRequest>(
    {
      responsibilityTransferArn: s.string(),
      _keysMap: {
        responsibilityTransferArn: "ResponsibilityTransferArn",
      },
    },
    { additionalProperties: s.json() },
  );
