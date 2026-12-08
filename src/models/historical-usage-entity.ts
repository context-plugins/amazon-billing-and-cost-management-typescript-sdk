import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bcmPricingCalculatorExpressionSchema,
  type BcmPricingCalculatorExpression,
} from "./bcm-pricing-calculator-expression.js";
import { billIntervalSchema, type BillInterval } from "./bill-interval.js";

export type HistoricalUsageEntity = {
  /** The Amazon Web Services service code associated with the usage. */
  serviceCode: string;
  /** The type of usage. */
  usageType: string;
  /** The specific operation associated with the usage. */
  operation: string;
  /** The location associated with the usage. */
  location?: string;
  /** The Amazon Web Services account ID associated with the usage. */
  usageAccountId: string;
  billInterval: BillInterval;
  filterExpression: BcmPricingCalculatorExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalUsageEntitySchema: Schema<HistoricalUsageEntity> = s.object<HistoricalUsageEntity>(
  {
    serviceCode: s.string(),
    usageType: s.string(),
    operation: s.string(),
    location: s.optional(s.string()),
    usageAccountId: s.string(),
    billInterval: billIntervalSchema,
    filterExpression: bcmPricingCalculatorExpressionSchema,
  },
  { additionalProperties: s.json() },
);
