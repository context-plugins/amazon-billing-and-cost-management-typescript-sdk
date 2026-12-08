import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currentInstanceSchema, type CurrentInstance } from "./current-instance.js";
import { findingReasonCodeSchema, type FindingReasonCode } from "./finding-reason-code.js";
import {
  modifyRecommendationDetailSchema,
  type ModifyRecommendationDetail,
} from "./modify-recommendation-detail.js";
import { rightsizingTypeSchema, type RightsizingType } from "./rightsizing-type.js";
import {
  terminateRecommendationDetailSchema,
  type TerminateRecommendationDetail,
} from "./terminate-recommendation-detail.js";

export type RightsizingRecommendation = {
  /** The account that this recommendation is for. */
  accountId?: string;
  currentInstance?: CurrentInstance;
  /** A recommendation to either terminate or modify the resource. */
  rightsizingType?: RightsizingType;
  modifyRecommendationDetail?: ModifyRecommendationDetail;
  terminateRecommendationDetail?: TerminateRecommendationDetail;
  /**
   * The list of possible reasons why the recommendation is generated, such as under- or
   * over-utilization of specific metrics (for example, CPU, Memory, Network).
   */
  findingReasonCodes?: FindingReasonCode[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rightsizingRecommendationSchema: Schema<RightsizingRecommendation> =
  s.object<RightsizingRecommendation>(
    {
      accountId: s.optional(s.string()),
      currentInstance: s.optional(s.lazy(() => currentInstanceSchema)),
      rightsizingType: s.optional(s.lazy(() => rightsizingTypeSchema)),
      modifyRecommendationDetail: s.optional(s.lazy(() => modifyRecommendationDetailSchema)),
      terminateRecommendationDetail: s.optional(s.lazy(() => terminateRecommendationDetailSchema)),
      findingReasonCodes: s.optional(s.array(s.lazy(() => findingReasonCodeSchema))),
      _keysMap: {
        accountId: "AccountId",
        currentInstance: "CurrentInstance",
        rightsizingType: "RightsizingType",
        modifyRecommendationDetail: "ModifyRecommendationDetail",
        terminateRecommendationDetail: "TerminateRecommendationDetail",
        findingReasonCodes: "FindingReasonCodes",
      },
    },
    { additionalProperties: s.json() },
  );
