import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource. */
export const CurrentResourceType = {
  Ec2Instance: "Ec2Instance",
  LambdaFunction: "LambdaFunction",
  EbsVolume: "EbsVolume",
  EcsService: "EcsService",
  Ec2AutoScalingGroup: "Ec2AutoScalingGroup",
  Ec2InstanceSavingsPlans: "Ec2InstanceSavingsPlans",
  ComputeSavingsPlans: "ComputeSavingsPlans",
  SageMakerSavingsPlans: "SageMakerSavingsPlans",
  Ec2ReservedInstances: "Ec2ReservedInstances",
  RdsReservedInstances: "RdsReservedInstances",
  OpenSearchReservedInstances: "OpenSearchReservedInstances",
  RedshiftReservedInstances: "RedshiftReservedInstances",
  ElastiCacheReservedInstances: "ElastiCacheReservedInstances",
  RdsDbInstanceStorage: "RdsDbInstanceStorage",
  RdsDbInstance: "RdsDbInstance",
  AuroraDbClusterStorage: "AuroraDbClusterStorage",
  DynamoDbReservedCapacity: "DynamoDbReservedCapacity",
  MemoryDbReservedInstances: "MemoryDbReservedInstances",
  NatGateway: "NatGateway",
  DynamoDbTable: "DynamoDBTable",
  ElastiCacheCluster: "ElastiCacheCluster",
  MemoryDbCluster: "MemoryDBCluster",
  DocumentDbCluster: "DocumentDBCluster",
  WorkSpaces: "WorkSpaces",
  SageMakerEndpoint: "SageMakerEndpoint",
} as const;
export type CurrentResourceType =
  | (typeof CurrentResourceType)[keyof typeof CurrentResourceType]
  | (string & {});

export const currentResourceTypeSchema: EnumSchema<CurrentResourceType> =
  s.enumOf<CurrentResourceType>(CurrentResourceType);
