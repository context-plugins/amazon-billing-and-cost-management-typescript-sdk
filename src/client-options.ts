import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * AWS Signature Version 4. The Authorization header carries an AWS4-HMAC-SHA256 signature over
   * the canonical request, with X-Amz-Date (and X-Amz-Security-Token for temporary credentials).
   * Not a bearer token.
   *
   * @remarks
   * Unset, it is read from `AMAZON_BILLING_AND_COST_MANAGEMENT_SIGV4`.
   */
  readonly sigv4?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    default?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAwsCostExplorerServiceBillEstimateApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAwsCostExplorerServiceBillingViewApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAwsCostExplorerServiceBudgetActionsApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAwsCostExplorerServiceDashboardApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAwsCostExplorerServiceExportApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAwsCostExplorerServiceInvoiceUnitApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAwsCostExplorerServiceOperationsApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    quaternary?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    septenary?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    denary?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    serverSavingsplansRegionAmazonawsCom?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    serverTaxRegionAmazonawsCom?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    serverApiPricingRegionAmazonawsCom?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAwsCostExplorerServiceReportDefinitionApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
  };
};
