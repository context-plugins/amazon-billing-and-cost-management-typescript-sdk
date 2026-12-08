import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { industriesSchema, type Industries } from "./industries.js";

export type TurkeyAdditionalInfo = {
  /**
   * The tax office where you're registered. You can enter this information as a string. The Tax
   * Settings API will add this information to your invoice. This parameter is required for
   * business-to-business (B2B) and business-to-government customers. It's not required for
   * business-to-consumer (B2C) customers.
   */
  taxOffice?: string;
  /**
   * The Registered Electronic Mail (REM) that is used to send notarized communication. This
   * parameter is optional for business-to-business (B2B) and business-to-government (B2G)
   * customers. It's not required for business-to-consumer (B2C) customers.
   */
  kepEmailId?: string;
  /**
   * Secondary tax ID (“harcama birimi VKN”si”). If one isn't provided, we will use your VKN as the
   * secondary ID.
   */
  secondaryTaxId?: string;
  /**
   * The industry information that tells the Tax Settings API if you're subject to additional
   * withholding taxes. This information required for business-to-business (B2B) customers. This
   * information is conditionally mandatory for B2B customers who are subject to KDV tax.
   */
  industries?: Industries;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const turkeyAdditionalInfoSchema: Schema<TurkeyAdditionalInfo> = s.object<TurkeyAdditionalInfo>(
  {
    taxOffice: s.optional(s.string()),
    kepEmailId: s.optional(s.string()),
    secondaryTaxId: s.optional(s.string()),
    industries: s.optional(s.lazy(() => industriesSchema)),
  },
  { additionalProperties: s.json() },
);
