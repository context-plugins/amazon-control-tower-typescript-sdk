import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusLandingZoneOperationFilterSchema,
  type StatusLandingZoneOperationFilter,
} from "./status-landing-zone-operation-filter.js";
import { typeSchema, type Type } from "./type.js";

export type LandingZoneOperationFilter = {
  /** The set of landing zone operation types selected by the filter. */
  types?: Type[];
  /** The statuses of the set of landing zone operations selected by the filter. */
  statuses?: StatusLandingZoneOperationFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const landingZoneOperationFilterSchema: Schema<LandingZoneOperationFilter> =
  s.object<LandingZoneOperationFilter>(
    {
      types: s.optional(s.array(s.lazy(() => typeSchema))),
      statuses: s.optional(s.array(s.lazy(() => statusLandingZoneOperationFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
