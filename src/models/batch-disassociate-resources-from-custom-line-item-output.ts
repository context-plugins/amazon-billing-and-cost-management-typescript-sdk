import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  disassociateResourceResponseElementSchema,
  type DisassociateResourceResponseElement,
} from "./disassociate-resource-response-element.js";

export type BatchDisassociateResourcesFromCustomLineItemOutput = {
  /**
   * A list of DisassociateResourceResponseElement for each resource that's been disassociated from
   * a percentage custom line item successfully.
   */
  successfullyDisassociatedResources?: DisassociateResourceResponseElement[];
  /**
   * A list of DisassociateResourceResponseElement for each resource that failed disassociation from
   * a percentage custom line item.
   */
  failedDisassociatedResources?: DisassociateResourceResponseElement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDisassociateResourcesFromCustomLineItemOutputSchema: Schema<BatchDisassociateResourcesFromCustomLineItemOutput> =
  s.object<BatchDisassociateResourcesFromCustomLineItemOutput>(
    {
      successfullyDisassociatedResources: s.optional(
        s.array(s.lazy(() => disassociateResourceResponseElementSchema)),
      ),
      failedDisassociatedResources: s.optional(
        s.array(s.lazy(() => disassociateResourceResponseElementSchema)),
      ),
      _keysMap: {
        successfullyDisassociatedResources: "SuccessfullyDisassociatedResources",
        failedDisassociatedResources: "FailedDisassociatedResources",
      },
    },
    { additionalProperties: s.json() },
  );
