import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auroraDbClusterStorageSchema, type AuroraDbClusterStorage } from "./aurora-db-cluster-storage.js";
import { computeSavingsPlansSchema, type ComputeSavingsPlans } from "./compute-savings-plans.js";
import { documentDbClusterSchema, type DocumentDbCluster } from "./document-db-cluster.js";
import {
  dynamoDbReservedCapacitySchema,
  type DynamoDbReservedCapacity,
} from "./dynamo-db-reserved-capacity.js";
import { dynamoDbTableSchema, type DynamoDbTable } from "./dynamo-db-table.js";
import { ebsVolumeSchema, type EbsVolume } from "./ebs-volume.js";
import { ec2AutoScalingGroupSchema, type Ec2AutoScalingGroup } from "./ec2-auto-scaling-group.js";
import { ec2InstanceSavingsPlansSchema, type Ec2InstanceSavingsPlans } from "./ec2-instance-savings-plans.js";
import { ec2InstanceSchema, type Ec2Instance } from "./ec2-instance.js";
import { ec2ReservedInstancesSchema, type Ec2ReservedInstances } from "./ec2-reserved-instances.js";
import { ecsServiceSchema, type EcsService } from "./ecs-service.js";
import { elastiCacheClusterSchema, type ElastiCacheCluster } from "./elasti-cache-cluster.js";
import {
  elastiCacheReservedInstancesSchema,
  type ElastiCacheReservedInstances,
} from "./elasti-cache-reserved-instances.js";
import { lambdaFunctionSchema, type LambdaFunction } from "./lambda-function.js";
import { memoryDbClusterSchema, type MemoryDbCluster } from "./memory-db-cluster.js";
import {
  memoryDbReservedInstancesSchema,
  type MemoryDbReservedInstances,
} from "./memory-db-reserved-instances.js";
import { natGatewaySchema, type NatGateway } from "./nat-gateway.js";
import {
  openSearchReservedInstancesSchema,
  type OpenSearchReservedInstances,
} from "./open-search-reserved-instances.js";
import { rdsDbInstanceStorageSchema, type RdsDbInstanceStorage } from "./rds-db-instance-storage.js";
import { rdsDbInstanceSchema, type RdsDbInstance } from "./rds-db-instance.js";
import { rdsReservedInstancesSchema, type RdsReservedInstances } from "./rds-reserved-instances.js";
import {
  redshiftReservedInstancesSchema,
  type RedshiftReservedInstances,
} from "./redshift-reserved-instances.js";
import { sageMakerEndpointSchema, type SageMakerEndpoint } from "./sage-maker-endpoint.js";
import { sageMakerSavingsPlansSchema, type SageMakerSavingsPlans } from "./sage-maker-savings-plans.js";
import { workSpacesSchema, type WorkSpaces } from "./work-spaces.js";

/** Exactly one member is set. */
export type CostOptimizationHubResourceDetails = {
  lambdaFunction?: LambdaFunction;
  ecsService?: EcsService;
  ec2Instance?: Ec2Instance;
  ebsVolume?: EbsVolume;
  ec2AutoScalingGroup?: Ec2AutoScalingGroup;
  ec2ReservedInstances?: Ec2ReservedInstances;
  rdsReservedInstances?: RdsReservedInstances;
  elastiCacheReservedInstances?: ElastiCacheReservedInstances;
  openSearchReservedInstances?: OpenSearchReservedInstances;
  redshiftReservedInstances?: RedshiftReservedInstances;
  ec2InstanceSavingsPlans?: Ec2InstanceSavingsPlans;
  computeSavingsPlans?: ComputeSavingsPlans;
  sageMakerSavingsPlans?: SageMakerSavingsPlans;
  rdsDbInstance?: RdsDbInstance;
  rdsDbInstanceStorage?: RdsDbInstanceStorage;
  auroraDbClusterStorage?: AuroraDbClusterStorage;
  dynamoDbReservedCapacity?: DynamoDbReservedCapacity;
  memoryDbReservedInstances?: MemoryDbReservedInstances;
  natGateway?: NatGateway;
  dynamoDbTable?: DynamoDbTable;
  elastiCacheCluster?: ElastiCacheCluster;
  memoryDbCluster?: MemoryDbCluster;
  documentDbCluster?: DocumentDbCluster;
  workSpaces?: WorkSpaces;
  sageMakerEndpoint?: SageMakerEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costOptimizationHubResourceDetailsSchema: Schema<CostOptimizationHubResourceDetails> =
  s.object<CostOptimizationHubResourceDetails>(
    {
      lambdaFunction: s.optional(s.lazy(() => lambdaFunctionSchema)),
      ecsService: s.optional(s.lazy(() => ecsServiceSchema)),
      ec2Instance: s.optional(s.lazy(() => ec2InstanceSchema)),
      ebsVolume: s.optional(s.lazy(() => ebsVolumeSchema)),
      ec2AutoScalingGroup: s.optional(s.lazy(() => ec2AutoScalingGroupSchema)),
      ec2ReservedInstances: s.optional(s.lazy(() => ec2ReservedInstancesSchema)),
      rdsReservedInstances: s.optional(s.lazy(() => rdsReservedInstancesSchema)),
      elastiCacheReservedInstances: s.optional(s.lazy(() => elastiCacheReservedInstancesSchema)),
      openSearchReservedInstances: s.optional(s.lazy(() => openSearchReservedInstancesSchema)),
      redshiftReservedInstances: s.optional(s.lazy(() => redshiftReservedInstancesSchema)),
      ec2InstanceSavingsPlans: s.optional(s.lazy(() => ec2InstanceSavingsPlansSchema)),
      computeSavingsPlans: s.optional(s.lazy(() => computeSavingsPlansSchema)),
      sageMakerSavingsPlans: s.optional(s.lazy(() => sageMakerSavingsPlansSchema)),
      rdsDbInstance: s.optional(s.lazy(() => rdsDbInstanceSchema)),
      rdsDbInstanceStorage: s.optional(s.lazy(() => rdsDbInstanceStorageSchema)),
      auroraDbClusterStorage: s.optional(s.lazy(() => auroraDbClusterStorageSchema)),
      dynamoDbReservedCapacity: s.optional(s.lazy(() => dynamoDbReservedCapacitySchema)),
      memoryDbReservedInstances: s.optional(s.lazy(() => memoryDbReservedInstancesSchema)),
      natGateway: s.optional(s.lazy(() => natGatewaySchema)),
      dynamoDbTable: s.optional(s.lazy(() => dynamoDbTableSchema)),
      elastiCacheCluster: s.optional(s.lazy(() => elastiCacheClusterSchema)),
      memoryDbCluster: s.optional(s.lazy(() => memoryDbClusterSchema)),
      documentDbCluster: s.optional(s.lazy(() => documentDbClusterSchema)),
      workSpaces: s.optional(s.lazy(() => workSpacesSchema)),
      sageMakerEndpoint: s.optional(s.lazy(() => sageMakerEndpointSchema)),
    },
    { additionalProperties: s.json() },
  );
