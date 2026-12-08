import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The method to use for testing the connection to the procurement portal. */
export const ConnectionTestingMethod = {
  ProdEnvDollarTest: "PROD_ENV_DOLLAR_TEST",
  TestEnvReplayTest: "TEST_ENV_REPLAY_TEST",
} as const;
export type ConnectionTestingMethod =
  | (typeof ConnectionTestingMethod)[keyof typeof ConnectionTestingMethod]
  | (string & {});

export const connectionTestingMethodSchema: EnumSchema<ConnectionTestingMethod> =
  s.enumOf<ConnectionTestingMethod>(ConnectionTestingMethod);
