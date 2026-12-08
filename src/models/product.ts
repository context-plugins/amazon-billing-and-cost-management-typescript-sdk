import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Product = {
  Ec2: "EC2",
  Fargate: "Fargate",
  Lambda: "Lambda",
  SageMaker: "SageMaker",
  Rds: "RDS",
  Dsql: "DSQL",
  DynamoDb: "DynamoDB",
  ElastiCache: "ElastiCache",
  DocDb: "DocDB",
  Neptune: "Neptune",
  Timestream: "Timestream",
  Keyspaces: "Keyspaces",
  Dms: "DMS",
  OpenSearch: "OpenSearch",
} as const;
export type Product = (typeof Product)[keyof typeof Product] | (string & {});

export const productSchema: EnumSchema<Product> = s.enumOf<Product>(Product);
