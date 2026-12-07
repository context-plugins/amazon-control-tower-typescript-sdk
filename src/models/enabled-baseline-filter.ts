import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inheritanceDriftStatusSchema, type InheritanceDriftStatus } from "./inheritance-drift-status.js";
import {
  statusEnabledBaselineFilterSchema,
  type StatusEnabledBaselineFilter,
} from "./status-enabled-baseline-filter.js";

export type EnabledBaselineFilter = {
  /** Identifiers for the targets of the Baseline filter operation. */
  targetIdentifiers?: string[];
  /** Identifiers for the Baseline objects returned as part of the filter operation. */
  baselineIdentifiers?: string[];
  /**
   * An optional filter that sets up a list of parentIdentifiers to filter the results of the
   * ListEnabledBaseline output.
   */
  parentIdentifiers?: string[];
  /** A list of EnablementStatus items. */
  statuses?: StatusEnabledBaselineFilter[];
  /** A list of EnabledBaselineDriftStatus items for enabled baselines. */
  inheritanceDriftStatuses?: InheritanceDriftStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledBaselineFilterSchema: Schema<EnabledBaselineFilter> = s.object<EnabledBaselineFilter>(
  {
    targetIdentifiers: s.optional(s.array(s.string())),
    baselineIdentifiers: s.optional(s.array(s.string())),
    parentIdentifiers: s.optional(s.array(s.string())),
    statuses: s.optional(s.array(s.lazy(() => statusEnabledBaselineFilterSchema))),
    inheritanceDriftStatuses: s.optional(s.array(s.lazy(() => inheritanceDriftStatusSchema))),
  },
  { additionalProperties: s.json() },
);
