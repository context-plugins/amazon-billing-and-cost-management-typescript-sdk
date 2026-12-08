import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ProductTypeVariantKqplas = {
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
export type ProductTypeVariantKqplas =
  | (typeof ProductTypeVariantKqplas)[keyof typeof ProductTypeVariantKqplas]
  | (string & {});

export const productTypeVariantKqplasSchema: EnumSchema<ProductTypeVariantKqplas> =
  s.enumOf<ProductTypeVariantKqplas>(ProductTypeVariantKqplas);
