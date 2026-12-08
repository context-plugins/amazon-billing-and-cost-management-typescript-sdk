import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateBillingGroupAccountGrouping = {
  /**
   * Specifies if this billing group will automatically associate newly added Amazon Web Services
   * accounts that join your consolidated billing family.
   */
  autoAssociate?: boolean;
  /**
   * The Amazon Resource Name (ARN) that identifies the transfer relationship. Note: Modifications
   * to the ResponsibilityTransferArn are not permitted for existing billing groups.
   */
  responsibilityTransferArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillingGroupAccountGroupingSchema: Schema<UpdateBillingGroupAccountGrouping> =
  s.object<UpdateBillingGroupAccountGrouping>(
    {
      autoAssociate: s.optional(s.boolean()),
      responsibilityTransferArn: s.optional(s.string()),
      _keysMap: {
        autoAssociate: "AutoAssociate",
        responsibilityTransferArn: "ResponsibilityTransferArn",
      },
    },
    { additionalProperties: s.json() },
  );
