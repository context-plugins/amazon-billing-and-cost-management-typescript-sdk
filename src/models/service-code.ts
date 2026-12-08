import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The service. */
export const ServiceCode = {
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
export type ServiceCode = (typeof ServiceCode)[keyof typeof ServiceCode] | (string & {});

export const serviceCodeSchema: EnumSchema<ServiceCode> = s.enumOf<ServiceCode>(ServiceCode);
