import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAwsCostExplorerServiceBillEstimateApi: (subPath: string) => UrlTemplate;
  defaultAwsCostExplorerServiceBillingViewApi: (subPath: string) => UrlTemplate;
  defaultAwsCostExplorerServiceBudgetActionsApi: (subPath: string) => UrlTemplate;
  defaultAwsCostExplorerServiceDashboardApi: (subPath: string) => UrlTemplate;
  defaultAwsCostExplorerServiceExportApi: (subPath: string) => UrlTemplate;
  defaultAwsCostExplorerServiceInvoiceUnitApi: (subPath: string) => UrlTemplate;
  defaultAwsCostExplorerServiceOperationsApi: (subPath: string) => UrlTemplate;
  quaternary: (subPath: string) => UrlTemplate;
  septenary: (subPath: string) => UrlTemplate;
  denary: (subPath: string) => UrlTemplate;
  serverSavingsplansRegionAmazonawsCom: (subPath: string) => UrlTemplate;
  serverTaxRegionAmazonawsCom: (subPath: string) => UrlTemplate;
  serverApiPricingRegionAmazonawsCom: (subPath: string) => UrlTemplate;
  defaultAwsCostExplorerServiceReportDefinitionApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://ce.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsCostExplorerServiceBillEstimateApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bcm-pricing-calculator.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsCostExplorerServiceBillingViewApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://billing.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsCostExplorerServiceBudgetActionsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://budgets.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsCostExplorerServiceDashboardApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bcm-dashboards.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsCostExplorerServiceExportApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bcm-data-exports.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsCostExplorerServiceInvoiceUnitApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://invoicing.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsCostExplorerServiceOperationsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://billingconductor.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  quaternary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://freetier.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  septenary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://cost-optimization-hub.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  denary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://bcm-recommended-actions.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  serverSavingsplansRegionAmazonawsCom: {
    baseUrl: s.of(s.defaulted(s.string(), "https://savingsplans.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  serverTaxRegionAmazonawsCom: {
    baseUrl: s.of(s.defaulted(s.string(), "https://tax.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  serverApiPricingRegionAmazonawsCom: {
    baseUrl: s.of(s.defaulted(s.string(), "https://api.pricing.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsCostExplorerServiceReportDefinitionApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://cur.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAwsCostExplorerServiceBillEstimateApi: resolveBaseUrl(
      defaultAwsCostExplorerServiceBillEstimateApiServer(options),
    ),
    defaultAwsCostExplorerServiceBillingViewApi: resolveBaseUrl(
      defaultAwsCostExplorerServiceBillingViewApiServer(options),
    ),
    defaultAwsCostExplorerServiceBudgetActionsApi: resolveBaseUrl(
      defaultAwsCostExplorerServiceBudgetActionsApiServer(options),
    ),
    defaultAwsCostExplorerServiceDashboardApi: resolveBaseUrl(
      defaultAwsCostExplorerServiceDashboardApiServer(options),
    ),
    defaultAwsCostExplorerServiceExportApi: resolveBaseUrl(
      defaultAwsCostExplorerServiceExportApiServer(options),
    ),
    defaultAwsCostExplorerServiceInvoiceUnitApi: resolveBaseUrl(
      defaultAwsCostExplorerServiceInvoiceUnitApiServer(options),
    ),
    defaultAwsCostExplorerServiceOperationsApi: resolveBaseUrl(
      defaultAwsCostExplorerServiceOperationsApiServer(options),
    ),
    quaternary: resolveBaseUrl(quaternaryServer(options)),
    septenary: resolveBaseUrl(septenaryServer(options)),
    denary: resolveBaseUrl(denaryServer(options)),
    serverSavingsplansRegionAmazonawsCom: resolveBaseUrl(serverSavingsplansRegionAmazonawsComServer(options)),
    serverTaxRegionAmazonawsCom: resolveBaseUrl(serverTaxRegionAmazonawsComServer(options)),
    serverApiPricingRegionAmazonawsCom: resolveBaseUrl(serverApiPricingRegionAmazonawsComServer(options)),
    defaultAwsCostExplorerServiceReportDefinitionApi: resolveBaseUrl(
      defaultAwsCostExplorerServiceReportDefinitionApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAwsCostExplorerServiceBillEstimateApi: (subPath) => ({
      baseUrl: base.defaultAwsCostExplorerServiceBillEstimateApi,
      subPath,
    }),
    defaultAwsCostExplorerServiceBillingViewApi: (subPath) => ({
      baseUrl: base.defaultAwsCostExplorerServiceBillingViewApi,
      subPath,
    }),
    defaultAwsCostExplorerServiceBudgetActionsApi: (subPath) => ({
      baseUrl: base.defaultAwsCostExplorerServiceBudgetActionsApi,
      subPath,
    }),
    defaultAwsCostExplorerServiceDashboardApi: (subPath) => ({
      baseUrl: base.defaultAwsCostExplorerServiceDashboardApi,
      subPath,
    }),
    defaultAwsCostExplorerServiceExportApi: (subPath) => ({
      baseUrl: base.defaultAwsCostExplorerServiceExportApi,
      subPath,
    }),
    defaultAwsCostExplorerServiceInvoiceUnitApi: (subPath) => ({
      baseUrl: base.defaultAwsCostExplorerServiceInvoiceUnitApi,
      subPath,
    }),
    defaultAwsCostExplorerServiceOperationsApi: (subPath) => ({
      baseUrl: base.defaultAwsCostExplorerServiceOperationsApi,
      subPath,
    }),
    quaternary: (subPath) => ({ baseUrl: base.quaternary, subPath }),
    septenary: (subPath) => ({ baseUrl: base.septenary, subPath }),
    denary: (subPath) => ({ baseUrl: base.denary, subPath }),
    serverSavingsplansRegionAmazonawsCom: (subPath) => ({
      baseUrl: base.serverSavingsplansRegionAmazonawsCom,
      subPath,
    }),
    serverTaxRegionAmazonawsCom: (subPath) => ({ baseUrl: base.serverTaxRegionAmazonawsCom, subPath }),
    serverApiPricingRegionAmazonawsCom: (subPath) => ({
      baseUrl: base.serverApiPricingRegionAmazonawsCom,
      subPath,
    }),
    defaultAwsCostExplorerServiceReportDefinitionApi: (subPath) => ({
      baseUrl: base.defaultAwsCostExplorerServiceReportDefinitionApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAwsCostExplorerServiceBillEstimateApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsCostExplorerServiceBillEstimateApi.baseUrl.decode(
      options.serverOptions?.defaultAwsCostExplorerServiceBillEstimateApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsCostExplorerServiceBillEstimateApi.region.decode(
        options.serverOptions?.defaultAwsCostExplorerServiceBillEstimateApi?.region,
      ),
    },
  };
}

function defaultAwsCostExplorerServiceBillingViewApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsCostExplorerServiceBillingViewApi.baseUrl.decode(
      options.serverOptions?.defaultAwsCostExplorerServiceBillingViewApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsCostExplorerServiceBillingViewApi.region.decode(
        options.serverOptions?.defaultAwsCostExplorerServiceBillingViewApi?.region,
      ),
    },
  };
}

function defaultAwsCostExplorerServiceBudgetActionsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsCostExplorerServiceBudgetActionsApi.baseUrl.decode(
      options.serverOptions?.defaultAwsCostExplorerServiceBudgetActionsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsCostExplorerServiceBudgetActionsApi.region.decode(
        options.serverOptions?.defaultAwsCostExplorerServiceBudgetActionsApi?.region,
      ),
    },
  };
}

function defaultAwsCostExplorerServiceDashboardApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsCostExplorerServiceDashboardApi.baseUrl.decode(
      options.serverOptions?.defaultAwsCostExplorerServiceDashboardApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsCostExplorerServiceDashboardApi.region.decode(
        options.serverOptions?.defaultAwsCostExplorerServiceDashboardApi?.region,
      ),
    },
  };
}

function defaultAwsCostExplorerServiceExportApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsCostExplorerServiceExportApi.baseUrl.decode(
      options.serverOptions?.defaultAwsCostExplorerServiceExportApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsCostExplorerServiceExportApi.region.decode(
        options.serverOptions?.defaultAwsCostExplorerServiceExportApi?.region,
      ),
    },
  };
}

function defaultAwsCostExplorerServiceInvoiceUnitApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsCostExplorerServiceInvoiceUnitApi.baseUrl.decode(
      options.serverOptions?.defaultAwsCostExplorerServiceInvoiceUnitApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsCostExplorerServiceInvoiceUnitApi.region.decode(
        options.serverOptions?.defaultAwsCostExplorerServiceInvoiceUnitApi?.region,
      ),
    },
  };
}

function defaultAwsCostExplorerServiceOperationsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsCostExplorerServiceOperationsApi.baseUrl.decode(
      options.serverOptions?.defaultAwsCostExplorerServiceOperationsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsCostExplorerServiceOperationsApi.region.decode(
        options.serverOptions?.defaultAwsCostExplorerServiceOperationsApi?.region,
      ),
    },
  };
}

function quaternaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.quaternary.baseUrl.decode(options.serverOptions?.quaternary?.baseUrl),
    variables: { region: serverSchemas.quaternary.region.decode(options.serverOptions?.quaternary?.region) },
  };
}

function septenaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.septenary.baseUrl.decode(options.serverOptions?.septenary?.baseUrl),
    variables: { region: serverSchemas.septenary.region.decode(options.serverOptions?.septenary?.region) },
  };
}

function denaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.denary.baseUrl.decode(options.serverOptions?.denary?.baseUrl),
    variables: { region: serverSchemas.denary.region.decode(options.serverOptions?.denary?.region) },
  };
}

function serverSavingsplansRegionAmazonawsComServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.serverSavingsplansRegionAmazonawsCom.baseUrl.decode(
      options.serverOptions?.serverSavingsplansRegionAmazonawsCom?.baseUrl,
    ),
    variables: {
      region: serverSchemas.serverSavingsplansRegionAmazonawsCom.region.decode(
        options.serverOptions?.serverSavingsplansRegionAmazonawsCom?.region,
      ),
    },
  };
}

function serverTaxRegionAmazonawsComServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.serverTaxRegionAmazonawsCom.baseUrl.decode(
      options.serverOptions?.serverTaxRegionAmazonawsCom?.baseUrl,
    ),
    variables: {
      region: serverSchemas.serverTaxRegionAmazonawsCom.region.decode(
        options.serverOptions?.serverTaxRegionAmazonawsCom?.region,
      ),
    },
  };
}

function serverApiPricingRegionAmazonawsComServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.serverApiPricingRegionAmazonawsCom.baseUrl.decode(
      options.serverOptions?.serverApiPricingRegionAmazonawsCom?.baseUrl,
    ),
    variables: {
      region: serverSchemas.serverApiPricingRegionAmazonawsCom.region.decode(
        options.serverOptions?.serverApiPricingRegionAmazonawsCom?.region,
      ),
    },
  };
}

function defaultAwsCostExplorerServiceReportDefinitionApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsCostExplorerServiceReportDefinitionApi.baseUrl.decode(
      options.serverOptions?.defaultAwsCostExplorerServiceReportDefinitionApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsCostExplorerServiceReportDefinitionApi.region.decode(
        options.serverOptions?.defaultAwsCostExplorerServiceReportDefinitionApi?.region,
      ),
    },
  };
}
