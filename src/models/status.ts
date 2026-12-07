import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An enumerated type (enum) with possible values of SUCCEEDED, FAILED, or IN_PROGRESS. */
export const Status = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
