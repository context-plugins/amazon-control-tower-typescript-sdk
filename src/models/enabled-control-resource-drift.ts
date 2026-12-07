import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusEnabledControlResourceDriftSchema,
  type StatusEnabledControlResourceDrift,
} from "./status-enabled-control-resource-drift.js";

export type EnabledControlResourceDrift = {
  /**
   * The status of resource drift for the enabled control, indicating whether the underlying
   * resources match the expected configuration.
   */
  status?: StatusEnabledControlResourceDrift;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledControlResourceDriftSchema: Schema<EnabledControlResourceDrift> =
  s.object<EnabledControlResourceDrift>(
    {
      status: s.optional(s.lazy(() => statusEnabledControlResourceDriftSchema)),
    },
    { additionalProperties: s.json() },
  );
