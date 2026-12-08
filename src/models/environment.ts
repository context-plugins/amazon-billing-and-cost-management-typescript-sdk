import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The environment identifier for the supplier in the procurement portal. PROD for production env,
 * or TEST for sandbox/test env.
 */
export const Environment = {
  Prod: "PROD",
  Test: "TEST",
} as const;
export type Environment = (typeof Environment)[keyof typeof Environment] | (string & {});

export const environmentSchema: EnumSchema<Environment> = s.enumOf<Environment>(Environment);
