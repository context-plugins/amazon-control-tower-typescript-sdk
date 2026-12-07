import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  landingZoneOperationFilterSchema,
  type LandingZoneOperationFilter,
} from "./landing-zone-operation-filter.js";

export type ListLandingzoneOperationsRequest = {
  filter?: LandingZoneOperationFilter;
  /** The token to continue the list from a previous API call with the same parameters. */
  nextToken?: string;
  /** How many results to return per API call. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLandingzoneOperationsRequestSchema: Schema<ListLandingzoneOperationsRequest> =
  s.object<ListLandingzoneOperationsRequest>(
    {
      filter: s.optional(s.lazy(() => landingZoneOperationFilterSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
