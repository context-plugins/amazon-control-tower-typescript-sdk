import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InheritanceDriftStatus = {
  InSync: "IN_SYNC",
  Drifted: "DRIFTED",
} as const;
export type InheritanceDriftStatus =
  | (typeof InheritanceDriftStatus)[keyof typeof InheritanceDriftStatus]
  | (string & {});

export const inheritanceDriftStatusSchema: EnumSchema<InheritanceDriftStatus> =
  s.enumOf<InheritanceDriftStatus>(InheritanceDriftStatus);
