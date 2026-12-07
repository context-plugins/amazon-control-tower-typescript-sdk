import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RemediationType = {
  InheritanceDrift: "INHERITANCE_DRIFT",
} as const;
export type RemediationType = (typeof RemediationType)[keyof typeof RemediationType] | (string & {});

export const remediationTypeSchema: EnumSchema<RemediationType> = s.enumOf<RemediationType>(RemediationType);
