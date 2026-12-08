import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The product type. */
export const ProductType = {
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
export type ProductType = (typeof ProductType)[keyof typeof ProductType] | (string & {});

export const productTypeSchema: EnumSchema<ProductType> = s.enumOf<ProductType>(ProductType);
