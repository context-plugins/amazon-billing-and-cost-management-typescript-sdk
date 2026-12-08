import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataQuerySchema, type DataQuery } from "./data-query.js";
import {
  destinationConfigurationsSchema,
  type DestinationConfigurations,
} from "./destination-configurations.js";
import { refreshCadenceSchema, type RefreshCadence } from "./refresh-cadence.js";

export type Export = {
  /** The Amazon Resource Name (ARN) for this export. */
  exportArn?: string;
  /** The name of this specific data export. */
  name: string;
  /** The description for this specific data export. */
  description?: string;
  dataQuery: DataQuery;
  destinationConfigurations: DestinationConfigurations;
  refreshCadence: RefreshCadence;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportSchema: Schema<Export> = s.object<Export>(
  {
    exportArn: s.optional(s.string()),
    name: s.string(),
    description: s.optional(s.string()),
    dataQuery: dataQuerySchema,
    destinationConfigurations: destinationConfigurationsSchema,
    refreshCadence: refreshCadenceSchema,
    _keysMap: {
      exportArn: "ExportArn",
      name: "Name",
      description: "Description",
      dataQuery: "DataQuery",
      destinationConfigurations: "DestinationConfigurations",
      refreshCadence: "RefreshCadence",
    },
  },
  { additionalProperties: s.json() },
);
