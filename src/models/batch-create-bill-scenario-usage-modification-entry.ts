import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { historicalUsageEntitySchema, type HistoricalUsageEntity } from "./historical-usage-entity.js";
import { usageAmountSchema, type UsageAmount } from "./usage-amount.js";

export type BatchCreateBillScenarioUsageModificationEntry = {
  /**
   * The Amazon Web Services service code for this usage modification. This identifies the specific
   * Amazon Web Services service to the customer as a unique short abbreviation. For example,
   * AmazonEC2 and AWSKMS.
   */
  serviceCode: string;
  /** Describes the usage details of the usage line item. */
  usageType: string;
  /**
   * The specific operation associated with this usage modification. Describes the specific Amazon
   * Web Services operation that this usage line models. For example, RunInstances indicates the
   * operation of an Amazon EC2 instance.
   */
  operation: string;
  /** The Availability Zone that this usage line uses. */
  availabilityZone?: string;
  /**
   * A unique identifier for this entry in the batch operation. This can be any valid string. This
   * key is useful to identify errors associated with any usage entry as any error is returned with
   * this key.
   */
  key: string;
  /** An optional group identifier for the usage modification. */
  group?: string;
  /** The Amazon Web Services account ID to which this usage will be applied to. */
  usageAccountId: string;
  /** The amount of usage you want to create for the service use you are modeling. */
  amounts?: UsageAmount[];
  historicalUsage?: HistoricalUsageEntity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateBillScenarioUsageModificationEntrySchema: Schema<BatchCreateBillScenarioUsageModificationEntry> =
  s.object<BatchCreateBillScenarioUsageModificationEntry>(
    {
      serviceCode: s.string(),
      usageType: s.string(),
      operation: s.string(),
      availabilityZone: s.optional(s.string()),
      key: s.string(),
      group: s.optional(s.string()),
      usageAccountId: s.string(),
      amounts: s.optional(s.array(s.lazy(() => usageAmountSchema))),
      historicalUsage: s.optional(s.lazy(() => historicalUsageEntitySchema)),
    },
    { additionalProperties: s.json() },
  );
