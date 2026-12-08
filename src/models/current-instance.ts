import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceDetailsSchema, type ResourceDetails } from "./resource-details.js";
import { resourceUtilizationSchema, type ResourceUtilization } from "./resource-utilization.js";
import { tagValuesSchema, type TagValues } from "./tag-values.js";

export type CurrentInstance = {
  /** Resource ID of the current instance. */
  resourceId?: string;
  /**
   * The name that you given an instance. This field shows as blank if you haven't given the
   * instance a name.
   */
  instanceName?: string;
  /** Cost allocation resource tags that are applied to the instance. */
  tags?: TagValues[];
  resourceDetails?: ResourceDetails;
  resourceUtilization?: ResourceUtilization;
  /** The number of hours during the lookback period that's covered by reservations. */
  reservationCoveredHoursInLookbackPeriod?: string;
  /** The number of hours during the lookback period that's covered by Savings Plans. */
  savingsPlansCoveredHoursInLookbackPeriod?: string;
  /** The number of hours during the lookback period that's billed at On-Demand rates. */
  onDemandHoursInLookbackPeriod?: string;
  /** The total number of hours that the instance ran during the lookback period. */
  totalRunningHoursInLookbackPeriod?: string;
  /** The current On-Demand cost of operating this instance on a monthly basis. */
  monthlyCost?: string;
  /** The currency code that Amazon Web Services used to calculate the costs for this instance. */
  currencyCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currentInstanceSchema: Schema<CurrentInstance> = s.object<CurrentInstance>(
  {
    resourceId: s.optional(s.string()),
    instanceName: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagValuesSchema))),
    resourceDetails: s.optional(s.lazy(() => resourceDetailsSchema)),
    resourceUtilization: s.optional(s.lazy(() => resourceUtilizationSchema)),
    reservationCoveredHoursInLookbackPeriod: s.optional(s.string()),
    savingsPlansCoveredHoursInLookbackPeriod: s.optional(s.string()),
    onDemandHoursInLookbackPeriod: s.optional(s.string()),
    totalRunningHoursInLookbackPeriod: s.optional(s.string()),
    monthlyCost: s.optional(s.string()),
    currencyCode: s.optional(s.string()),
    _keysMap: {
      resourceId: "ResourceId",
      instanceName: "InstanceName",
      tags: "Tags",
      resourceDetails: "ResourceDetails",
      resourceUtilization: "ResourceUtilization",
      reservationCoveredHoursInLookbackPeriod: "ReservationCoveredHoursInLookbackPeriod",
      savingsPlansCoveredHoursInLookbackPeriod: "SavingsPlansCoveredHoursInLookbackPeriod",
      onDemandHoursInLookbackPeriod: "OnDemandHoursInLookbackPeriod",
      totalRunningHoursInLookbackPeriod: "TotalRunningHoursInLookbackPeriod",
      monthlyCost: "MonthlyCost",
      currencyCode: "CurrencyCode",
    },
  },
  { additionalProperties: s.json() },
);
