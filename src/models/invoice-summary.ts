import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billTypeSchema, type BillType } from "./bill-type.js";
import { einvoiceDeliveryStatusSchema, type EinvoiceDeliveryStatus } from "./einvoice-delivery-status.js";
import { entitySchema, type Entity } from "./entity.js";
import { invoiceCurrencyAmountSchema, type InvoiceCurrencyAmount } from "./invoice-currency-amount.js";
import { invoiceFrequencySchema, type InvoiceFrequency } from "./invoice-frequency.js";
import { invoiceTypeSchema, type InvoiceType } from "./invoice-type.js";
import { invoicingBillingPeriodSchema, type InvoicingBillingPeriod } from "./invoicing-billing-period.js";
import {
  receiverRoleInvoiceSummarySchema,
  type ReceiverRoleInvoiceSummary,
} from "./receiver-role-invoice-summary.js";
import { taxAuthorityStatusSchema, type TaxAuthorityStatus } from "./tax-authority-status.js";

export type InvoiceSummary = {
  /** The Amazon Web Services account ID. */
  accountId?: string;
  /** The invoice ID. */
  invoiceId?: string;
  /** The issued date of the invoice. */
  issuedDate?: string;
  /** The invoice due date. */
  dueDate?: string;
  /**
   * The list of Amazon Web Services account IDs that are the bill source of the invoice. Currently,
   * only a single bill source account is returned.
   */
  billSourceAccounts?: string[];
  /** The total number of accounts that are the bill source of the invoice. */
  billSourceAccountsTotalCount?: number;
  /** The role of the invoice receiver. */
  receiverRole?: ReceiverRoleInvoiceSummary;
  entity?: Entity;
  billingPeriod?: InvoicingBillingPeriod;
  /** The frequency of the invoice. */
  invoiceFrequency?: InvoiceFrequency;
  /** The type of the bill. */
  billType?: BillType;
  /** The type of invoice. */
  invoiceType?: InvoiceType;
  /**
   * The commercial invoice ID. This is only applicable for tax invoices and identifies the
   * associated commercial invoice.
   */
  commercialInvoiceId?: string;
  /** The initial or original invoice ID. */
  originalInvoiceId?: string;
  /** The purchase order number associated to the invoice. */
  purchaseOrderNumber?: string;
  /** The e-invoice delivery status. */
  einvoiceDeliveryStatus?: EinvoiceDeliveryStatus;
  /**
   * The current status of an invoice as reported to the tax authority. This captures scenarios
   * where an invoice may be cancelled after issuance.
   */
  taxAuthorityStatus?: TaxAuthorityStatus;
  baseCurrencyAmount?: InvoiceCurrencyAmount;
  taxCurrencyAmount?: InvoiceCurrencyAmount;
  paymentCurrencyAmount?: InvoiceCurrencyAmount;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoiceSummarySchema: Schema<InvoiceSummary> = s.object<InvoiceSummary>(
  {
    accountId: s.optional(s.string()),
    invoiceId: s.optional(s.string()),
    issuedDate: s.optional(s.string()),
    dueDate: s.optional(s.string()),
    billSourceAccounts: s.optional(s.array(s.string())),
    billSourceAccountsTotalCount: s.optional(s.int()),
    receiverRole: s.optional(s.lazy(() => receiverRoleInvoiceSummarySchema)),
    entity: s.optional(s.lazy(() => entitySchema)),
    billingPeriod: s.optional(s.lazy(() => invoicingBillingPeriodSchema)),
    invoiceFrequency: s.optional(s.lazy(() => invoiceFrequencySchema)),
    billType: s.optional(s.lazy(() => billTypeSchema)),
    invoiceType: s.optional(s.lazy(() => invoiceTypeSchema)),
    commercialInvoiceId: s.optional(s.string()),
    originalInvoiceId: s.optional(s.string()),
    purchaseOrderNumber: s.optional(s.string()),
    einvoiceDeliveryStatus: s.optional(s.lazy(() => einvoiceDeliveryStatusSchema)),
    taxAuthorityStatus: s.optional(s.lazy(() => taxAuthorityStatusSchema)),
    baseCurrencyAmount: s.optional(s.lazy(() => invoiceCurrencyAmountSchema)),
    taxCurrencyAmount: s.optional(s.lazy(() => invoiceCurrencyAmountSchema)),
    paymentCurrencyAmount: s.optional(s.lazy(() => invoiceCurrencyAmountSchema)),
    _keysMap: {
      accountId: "AccountId",
      invoiceId: "InvoiceId",
      issuedDate: "IssuedDate",
      dueDate: "DueDate",
      billSourceAccounts: "BillSourceAccounts",
      billSourceAccountsTotalCount: "BillSourceAccountsTotalCount",
      receiverRole: "ReceiverRole",
      entity: "Entity",
      billingPeriod: "BillingPeriod",
      invoiceFrequency: "InvoiceFrequency",
      billType: "BillType",
      invoiceType: "InvoiceType",
      commercialInvoiceId: "CommercialInvoiceId",
      originalInvoiceId: "OriginalInvoiceId",
      purchaseOrderNumber: "PurchaseOrderNumber",
      einvoiceDeliveryStatus: "EinvoiceDeliveryStatus",
      taxAuthorityStatus: "TaxAuthorityStatus",
      baseCurrencyAmount: "BaseCurrencyAmount",
      taxCurrencyAmount: "TaxCurrencyAmount",
      paymentCurrencyAmount: "PaymentCurrencyAmount",
    },
  },
  { additionalProperties: s.json() },
);
