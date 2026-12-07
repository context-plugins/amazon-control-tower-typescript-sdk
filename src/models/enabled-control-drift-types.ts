import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enabledControlInheritanceDriftSchema,
  type EnabledControlInheritanceDrift,
} from "./enabled-control-inheritance-drift.js";
import {
  enabledControlResourceDriftSchema,
  type EnabledControlResourceDrift,
} from "./enabled-control-resource-drift.js";

export type EnabledControlDriftTypes = {
  inheritance?: EnabledControlInheritanceDrift;
  resource?: EnabledControlResourceDrift;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledControlDriftTypesSchema: Schema<EnabledControlDriftTypes> =
  s.object<EnabledControlDriftTypes>(
    {
      inheritance: s.optional(s.lazy(() => enabledControlInheritanceDriftSchema)),
      resource: s.optional(s.lazy(() => enabledControlResourceDriftSchema)),
    },
    { additionalProperties: s.json() },
  );
