import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A recommendation to either terminate or modify the resource. */
export const RightsizingType = {
  Terminate: "TERMINATE",
  Modify: "MODIFY",
} as const;
export type RightsizingType = (typeof RightsizingType)[keyof typeof RightsizingType] | (string & {});

export const rightsizingTypeSchema: EnumSchema<RightsizingType> = s.enumOf<RightsizingType>(RightsizingType);
