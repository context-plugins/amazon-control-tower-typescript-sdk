import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enabledBaselineDriftTypesSchema,
  type EnabledBaselineDriftTypes,
} from "./enabled-baseline-drift-types.js";

export type EnabledBaselineDriftStatusSummary = {
  types?: EnabledBaselineDriftTypes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledBaselineDriftStatusSummarySchema: Schema<EnabledBaselineDriftStatusSummary> =
  s.object<EnabledBaselineDriftStatusSummary>(
    {
      types: s.optional(s.lazy(() => enabledBaselineDriftTypesSchema)),
    },
    { additionalProperties: s.json() },
  );
