import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { featureConfigurationsSchema, type FeatureConfigurations } from "./feature-configurations.js";
import { portalNameSchema, type PortalName } from "./portal-name.js";

export type ProcurementPortal = {
  /** The unique identifier of the procurement portal. */
  portalIdentifier: string;
  /** The name of the procurement portal. */
  portalName: PortalName;
  /** The display name of the procurement portal. */
  portalDisplayName?: string;
  defaultFeatureConfigurations?: FeatureConfigurations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const procurementPortalSchema: Schema<ProcurementPortal> = s.object<ProcurementPortal>(
  {
    portalIdentifier: s.string(),
    portalName: portalNameSchema,
    portalDisplayName: s.optional(s.string()),
    defaultFeatureConfigurations: s.optional(s.lazy(() => featureConfigurationsSchema)),
    _keysMap: {
      portalIdentifier: "PortalIdentifier",
      portalName: "PortalName",
      portalDisplayName: "PortalDisplayName",
      defaultFeatureConfigurations: "DefaultFeatureConfigurations",
    },
  },
  { additionalProperties: s.json() },
);
