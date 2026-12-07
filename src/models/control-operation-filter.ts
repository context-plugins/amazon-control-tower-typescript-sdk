import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlOperationTypeSchema, type ControlOperationType } from "./control-operation-type.js";
import {
  statusControlOperationFilterSchema,
  type StatusControlOperationFilter,
} from "./status-control-operation-filter.js";

export type ControlOperationFilter = {
  /** The set of controlIdentifier returned by the filter. */
  controlIdentifiers?: string[];
  /** The set of targetIdentifier objects returned by the filter. */
  targetIdentifiers?: string[];
  /** The set controlIdentifier of enabled controls selected by the filter. */
  enabledControlIdentifiers?: string[];
  /** Lists the status of control operations. */
  statuses?: StatusControlOperationFilter[];
  /** The set of ControlOperation objects returned by the filter. */
  controlOperationTypes?: ControlOperationType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlOperationFilterSchema: Schema<ControlOperationFilter> = s.object<ControlOperationFilter>(
  {
    controlIdentifiers: s.optional(s.array(s.string())),
    targetIdentifiers: s.optional(s.array(s.string())),
    enabledControlIdentifiers: s.optional(s.array(s.string())),
    statuses: s.optional(s.array(s.lazy(() => statusControlOperationFilterSchema))),
    controlOperationTypes: s.optional(s.array(s.lazy(() => controlOperationTypeSchema))),
  },
  { additionalProperties: s.json() },
);
