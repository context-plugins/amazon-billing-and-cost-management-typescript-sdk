import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  associateResourceResponseElementSchema,
  type AssociateResourceResponseElement,
} from "./associate-resource-response-element.js";

export type BatchAssociateResourcesToCustomLineItemOutput = {
  /**
   * A list of AssociateResourceResponseElement for each resource that's been associated to a
   * percentage custom line item successfully.
   */
  successfullyAssociatedResources?: AssociateResourceResponseElement[];
  /**
   * A list of AssociateResourceResponseElement for each resource that failed association to a
   * percentage custom line item.
   */
  failedAssociatedResources?: AssociateResourceResponseElement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateResourcesToCustomLineItemOutputSchema: Schema<BatchAssociateResourcesToCustomLineItemOutput> =
  s.object<BatchAssociateResourcesToCustomLineItemOutput>(
    {
      successfullyAssociatedResources: s.optional(
        s.array(s.lazy(() => associateResourceResponseElementSchema)),
      ),
      failedAssociatedResources: s.optional(s.array(s.lazy(() => associateResourceResponseElementSchema))),
      _keysMap: {
        successfullyAssociatedResources: "SuccessfullyAssociatedResources",
        failedAssociatedResources: "FailedAssociatedResources",
      },
    },
    { additionalProperties: s.json() },
  );
