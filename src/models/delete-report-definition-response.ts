import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteReportDefinitionResponse = {
  responseMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReportDefinitionResponseSchema: Schema<DeleteReportDefinitionResponse> =
  s.object<DeleteReportDefinitionResponse>(
    {
      responseMessage: s.optional(s.string()),
      _keysMap: {
        responseMessage: "ResponseMessage",
      },
    },
    { additionalProperties: s.json() },
  );
