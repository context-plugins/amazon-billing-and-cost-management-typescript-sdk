import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AnomalyDetection } from "./resources/anomaly-detection.js";
import { AnomalyMonitorApi } from "./resources/anomaly-monitor-api.js";
import { AnomalySubscriptionApi } from "./resources/anomaly-subscription-api.js";
import { BillEstimate } from "./resources/bill-estimate.js";
import { BillScenarioCommitmentModification } from "./resources/bill-scenario-commitment-modification.js";
import { BillScenarioUsageModification } from "./resources/bill-scenario-usage-modification.js";
import { BillScenario } from "./resources/bill-scenario.js";
import { BillingView } from "./resources/billing-view.js";
import { BudgetActions } from "./resources/budget-actions.js";
import { Budgets } from "./resources/budgets.js";
import { Contract } from "./resources/contract.js";
import { ContractualInvestmentAttestation } from "./resources/contractual-investment-attestation.js";
import { CostAndUsage } from "./resources/cost-and-usage.js";
import { CostCategories } from "./resources/cost-categories.js";
import { CostCategoryDefinition } from "./resources/cost-category-definition.js";
import { Dashboard } from "./resources/dashboard.js";
import { ExportApi } from "./resources/export-api.js";
import { Forecasting } from "./resources/forecasting.js";
import { InvoiceUnitApi } from "./resources/invoice-unit-api.js";
import { Notifications } from "./resources/notifications.js";
import { Operations } from "./resources/operations.js";
import { ProcurementPortalPreferenceApi } from "./resources/procurement-portal-preference-api.js";
import { Recommendations } from "./resources/recommendations.js";
import { ReportDefinitionApi } from "./resources/report-definition-api.js";
import { ScheduledReportApi } from "./resources/scheduled-report-api.js";
import { SourceView } from "./resources/source-view.js";
import { SubscriberApi } from "./resources/subscriber-api.js";
import { Tags } from "./resources/tags.js";
import { WorkloadEstimateUsage } from "./resources/workload-estimate-usage.js";
import { WorkloadEstimate } from "./resources/workload-estimate.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Cost Explorer Service. 3 operation(s).
 */
export class AmazonBillingAndCostManagementClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #anomalyDetection?: AnomalyDetection;
  #anomalyMonitorApi?: AnomalyMonitorApi;
  #anomalySubscriptionApi?: AnomalySubscriptionApi;
  #billEstimate?: BillEstimate;
  #billScenario?: BillScenario;
  #billScenarioCommitmentModification?: BillScenarioCommitmentModification;
  #billScenarioUsageModification?: BillScenarioUsageModification;
  #billingView?: BillingView;
  #budgetActions?: BudgetActions;
  #budgets?: Budgets;
  #contract?: Contract;
  #contractualInvestmentAttestation?: ContractualInvestmentAttestation;
  #costAndUsage?: CostAndUsage;
  #costCategories?: CostCategories;
  #costCategoryDefinition?: CostCategoryDefinition;
  #dashboard?: Dashboard;
  #exportApi?: ExportApi;
  #forecasting?: Forecasting;
  #invoiceUnitApi?: InvoiceUnitApi;
  #notifications?: Notifications;
  #operations?: Operations;
  #procurementPortalPreferenceApi?: ProcurementPortalPreferenceApi;
  #recommendations?: Recommendations;
  #reportDefinitionApi?: ReportDefinitionApi;
  #scheduledReportApi?: ScheduledReportApi;
  #sourceView?: SourceView;
  #subscriberApi?: SubscriberApi;
  #tags?: Tags;
  #workloadEstimate?: WorkloadEstimate;
  #workloadEstimateUsage?: WorkloadEstimateUsage;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_BILLING_AND_COST_MANAGEMENT_LOG"),
      defaultHeaders: [
        {
          name: "User-Agent",
          value: "AmazonBillingAndCostManagementClient/0.1.0 TypeScript",
          schema: s.string(),
        },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get anomalyDetection(): AnomalyDetection {
    return (this.#anomalyDetection ??= new AnomalyDetection(this.#rawClient, this.#servers, this.#auth));
  }

  get anomalyMonitorApi(): AnomalyMonitorApi {
    return (this.#anomalyMonitorApi ??= new AnomalyMonitorApi(this.#rawClient, this.#servers, this.#auth));
  }

  get anomalySubscriptionApi(): AnomalySubscriptionApi {
    return (this.#anomalySubscriptionApi ??= new AnomalySubscriptionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get billEstimate(): BillEstimate {
    return (this.#billEstimate ??= new BillEstimate(this.#rawClient, this.#servers, this.#auth));
  }

  get billScenario(): BillScenario {
    return (this.#billScenario ??= new BillScenario(this.#rawClient, this.#servers, this.#auth));
  }

  get billScenarioCommitmentModification(): BillScenarioCommitmentModification {
    return (this.#billScenarioCommitmentModification ??= new BillScenarioCommitmentModification(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get billScenarioUsageModification(): BillScenarioUsageModification {
    return (this.#billScenarioUsageModification ??= new BillScenarioUsageModification(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get billingView(): BillingView {
    return (this.#billingView ??= new BillingView(this.#rawClient, this.#servers, this.#auth));
  }

  get budgetActions(): BudgetActions {
    return (this.#budgetActions ??= new BudgetActions(this.#rawClient, this.#servers, this.#auth));
  }

  get budgets(): Budgets {
    return (this.#budgets ??= new Budgets(this.#rawClient, this.#servers, this.#auth));
  }

  get contract(): Contract {
    return (this.#contract ??= new Contract(this.#rawClient, this.#servers, this.#auth));
  }

  get contractualInvestmentAttestation(): ContractualInvestmentAttestation {
    return (this.#contractualInvestmentAttestation ??= new ContractualInvestmentAttestation(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get costAndUsage(): CostAndUsage {
    return (this.#costAndUsage ??= new CostAndUsage(this.#rawClient, this.#servers, this.#auth));
  }

  get costCategories(): CostCategories {
    return (this.#costCategories ??= new CostCategories(this.#rawClient, this.#servers, this.#auth));
  }

  get costCategoryDefinition(): CostCategoryDefinition {
    return (this.#costCategoryDefinition ??= new CostCategoryDefinition(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dashboard(): Dashboard {
    return (this.#dashboard ??= new Dashboard(this.#rawClient, this.#servers, this.#auth));
  }

  get exportApi(): ExportApi {
    return (this.#exportApi ??= new ExportApi(this.#rawClient, this.#servers, this.#auth));
  }

  get forecasting(): Forecasting {
    return (this.#forecasting ??= new Forecasting(this.#rawClient, this.#servers, this.#auth));
  }

  get invoiceUnitApi(): InvoiceUnitApi {
    return (this.#invoiceUnitApi ??= new InvoiceUnitApi(this.#rawClient, this.#servers, this.#auth));
  }

  get notifications(): Notifications {
    return (this.#notifications ??= new Notifications(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get procurementPortalPreferenceApi(): ProcurementPortalPreferenceApi {
    return (this.#procurementPortalPreferenceApi ??= new ProcurementPortalPreferenceApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get recommendations(): Recommendations {
    return (this.#recommendations ??= new Recommendations(this.#rawClient, this.#servers, this.#auth));
  }

  get reportDefinitionApi(): ReportDefinitionApi {
    return (this.#reportDefinitionApi ??= new ReportDefinitionApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get scheduledReportApi(): ScheduledReportApi {
    return (this.#scheduledReportApi ??= new ScheduledReportApi(this.#rawClient, this.#servers, this.#auth));
  }

  get sourceView(): SourceView {
    return (this.#sourceView ??= new SourceView(this.#rawClient, this.#servers, this.#auth));
  }

  get subscriberApi(): SubscriberApi {
    return (this.#subscriberApi ??= new SubscriberApi(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get workloadEstimate(): WorkloadEstimate {
    return (this.#workloadEstimate ??= new WorkloadEstimate(this.#rawClient, this.#servers, this.#auth));
  }

  get workloadEstimateUsage(): WorkloadEstimateUsage {
    return (this.#workloadEstimateUsage ??= new WorkloadEstimateUsage(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }
}
