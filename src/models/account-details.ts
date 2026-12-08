import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountMetaDataSchema, type AccountMetaData } from "./account-meta-data.js";
import { taxInheritanceDetailsSchema, type TaxInheritanceDetails } from "./tax-inheritance-details.js";
import {
  taxRegistrationWithJurisdictionSchema,
  type TaxRegistrationWithJurisdiction,
} from "./tax-registration-with-jurisdiction.js";

export type AccountDetails = {
  /** List of unique account identifiers. */
  accountId?: string;
  taxRegistration?: TaxRegistrationWithJurisdiction;
  taxInheritanceDetails?: TaxInheritanceDetails;
  accountMetaData?: AccountMetaData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountDetailsSchema: Schema<AccountDetails> = s.object<AccountDetails>(
  {
    accountId: s.optional(s.string()),
    taxRegistration: s.optional(s.lazy(() => taxRegistrationWithJurisdictionSchema)),
    taxInheritanceDetails: s.optional(s.lazy(() => taxInheritanceDetailsSchema)),
    accountMetaData: s.optional(s.lazy(() => accountMetaDataSchema)),
  },
  { additionalProperties: s.json() },
);
