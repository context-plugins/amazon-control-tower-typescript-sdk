import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  driftStatusEnabledControlFilterSchema,
  type DriftStatusEnabledControlFilter,
} from "./drift-status-enabled-control-filter.js";
import {
  inheritanceDriftStatusAwsControlTowerControlsApiSchema,
  type InheritanceDriftStatusAwsControlTowerControlsApi,
} from "./inheritance-drift-status-aws-control-tower-controls-api.js";
import { resourceDriftStatusSchema, type ResourceDriftStatus } from "./resource-drift-status.js";
import {
  statusEnabledControlFilterSchema,
  type StatusEnabledControlFilter,
} from "./status-enabled-control-filter.js";

export type EnabledControlFilter = {
  /** The set of controlIdentifier returned by the filter. */
  controlIdentifiers?: string[];
  /** A list of EnablementStatus items. */
  statuses?: StatusEnabledControlFilter[];
  /** A list of DriftStatus items. */
  driftStatuses?: DriftStatusEnabledControlFilter[];
  /**
   * Filters enabled controls by their parent control identifiers, allowing you to find child
   * controls of specific parent controls.
   */
  parentIdentifiers?: string[];
  /**
   * Filters enabled controls by their inheritance drift status, allowing you to find controls with
   * specific inheritance-related drift conditions.
   */
  inheritanceDriftStatuses?: InheritanceDriftStatusAwsControlTowerControlsApi[];
  /**
   * Filters enabled controls by their resource drift status, allowing you to find controls with
   * specific resource-related drift conditions.
   */
  resourceDriftStatuses?: ResourceDriftStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledControlFilterSchema: Schema<EnabledControlFilter> = s.object<EnabledControlFilter>(
  {
    controlIdentifiers: s.optional(s.array(s.string())),
    statuses: s.optional(s.array(s.lazy(() => statusEnabledControlFilterSchema))),
    driftStatuses: s.optional(s.array(s.lazy(() => driftStatusEnabledControlFilterSchema))),
    parentIdentifiers: s.optional(s.array(s.string())),
    inheritanceDriftStatuses: s.optional(
      s.array(s.lazy(() => inheritanceDriftStatusAwsControlTowerControlsApiSchema)),
    ),
    resourceDriftStatuses: s.optional(s.array(s.lazy(() => resourceDriftStatusSchema))),
  },
  { additionalProperties: s.json() },
);
