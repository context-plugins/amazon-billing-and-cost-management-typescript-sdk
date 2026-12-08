import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const S3Region = {
  AfSouth1: "af-south-1",
  ApEast1: "ap-east-1",
  ApSouth1: "ap-south-1",
  ApSouth2: "ap-south-2",
  ApSoutheast1: "ap-southeast-1",
  ApSoutheast2: "ap-southeast-2",
  ApSoutheast3: "ap-southeast-3",
  ApNortheast1: "ap-northeast-1",
  ApNortheast2: "ap-northeast-2",
  ApNortheast3: "ap-northeast-3",
  CaCentral1: "ca-central-1",
  EuCentral1: "eu-central-1",
  EuCentral2: "eu-central-2",
  EuWest1: "eu-west-1",
  EuWest2: "eu-west-2",
  EuWest3: "eu-west-3",
  EuNorth1: "eu-north-1",
  EuSouth1: "eu-south-1",
  EuSouth2: "eu-south-2",
  MeCentral1: "me-central-1",
  MeSouth1: "me-south-1",
  SaEast1: "sa-east-1",
  UsEast1: "us-east-1",
  UsEast2: "us-east-2",
  UsWest1: "us-west-1",
  UsWest2: "us-west-2",
  CnNorth1: "cn-north-1",
  CnNorthwest1: "cn-northwest-1",
} as const;
export type S3Region = (typeof S3Region)[keyof typeof S3Region] | (string & {});

export const s3RegionSchema: EnumSchema<S3Region> = s.enumOf<S3Region>(S3Region);
