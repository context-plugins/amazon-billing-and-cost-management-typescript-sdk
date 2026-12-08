import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvoicingDateInterval = {
  /**
   * The beginning of the time period that you want invoice-related documents for. The start date is
   * inclusive. For example, if start is 2019-01-01, AWS retrieves invoices starting at 2019-01-01
   * up to the end date.
   */
  startDate: string;
  /**
   * The end of the time period that you want invoice-related documents for. The end date is
   * exclusive. For example, if end is 2019-01-10, Amazon Web Services retrieves invoice-related
   * documents from the start date up to, but not including, 2018-01-10.
   */
  endDate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoicingDateIntervalSchema: Schema<InvoicingDateInterval> = s.object<InvoicingDateInterval>(
  {
    startDate: s.string(),
    endDate: s.string(),
    _keysMap: {
      startDate: "StartDate",
      endDate: "EndDate",
    },
  },
  { additionalProperties: s.json() },
);
