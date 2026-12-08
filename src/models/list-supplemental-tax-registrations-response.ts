import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  supplementalTaxRegistrationSchema,
  type SupplementalTaxRegistration,
} from "./supplemental-tax-registration.js";

export type ListSupplementalTaxRegistrationsResponse = {
  /** The list of supplemental tax registrations. */
  taxRegistrations: SupplementalTaxRegistration[];
  /** The token to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSupplementalTaxRegistrationsResponseSchema: Schema<ListSupplementalTaxRegistrationsResponse> =
  s.object<ListSupplementalTaxRegistrationsResponse>(
    {
      taxRegistrations: s.array(s.lazy(() => supplementalTaxRegistrationSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
