import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { natGatewayConfigurationSchema, type NatGatewayConfiguration } from "./nat-gateway-configuration.js";
import { resourceCostCalculationSchema, type ResourceCostCalculation } from "./resource-cost-calculation.js";

export type NatGateway = {
  configuration?: NatGatewayConfiguration;
  costCalculation?: ResourceCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const natGatewaySchema: Schema<NatGateway> = s.object<NatGateway>(
  {
    configuration: s.optional(s.lazy(() => natGatewayConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => resourceCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
