import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invoiceConfigurationSchema, type InvoiceConfiguration } from "./invoice-configuration.js";

export type FeatureConfigurations = {
  invoiceConfiguration?: InvoiceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const featureConfigurationsSchema: Schema<FeatureConfigurations> = s.object<FeatureConfigurations>(
  {
    invoiceConfiguration: s.optional(s.lazy(() => invoiceConfigurationSchema)),
    _keysMap: {
      invoiceConfiguration: "InvoiceConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
