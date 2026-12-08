import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ServiceCodeDescribeSavingsPlansOfferingRatesRequest = {
  AmazonEc2: "AmazonEC2",
  AmazonEcs: "AmazonECS",
  AmazonEks: "AmazonEKS",
  AwsLambda: "AWSLambda",
  AmazonSageMaker: "AmazonSageMaker",
  AmazonRds: "AmazonRDS",
  AuroraDsql: "AuroraDSQL",
  AmazonDynamoDb: "AmazonDynamoDB",
  AmazonElastiCache: "AmazonElastiCache",
  AmazonDocDb: "AmazonDocDB",
  AmazonNeptune: "AmazonNeptune",
  AmazonTimestream: "AmazonTimestream",
  AmazonMcs: "AmazonMCS",
  AwsDatabaseMigrationSvc: "AWSDatabaseMigrationSvc",
  AmazonEs: "AmazonES",
} as const;
export type ServiceCodeDescribeSavingsPlansOfferingRatesRequest =
  | (typeof ServiceCodeDescribeSavingsPlansOfferingRatesRequest)[keyof typeof ServiceCodeDescribeSavingsPlansOfferingRatesRequest]
  | (string & {});

export const serviceCodeDescribeSavingsPlansOfferingRatesRequestSchema: EnumSchema<ServiceCodeDescribeSavingsPlansOfferingRatesRequest> =
  s.enumOf<ServiceCodeDescribeSavingsPlansOfferingRatesRequest>(
    ServiceCodeDescribeSavingsPlansOfferingRatesRequest,
  );
