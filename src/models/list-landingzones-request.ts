import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLandingzonesRequest = {
  /** The token to continue the list from a previous API call with the same parameters. */
  nextToken?: string;
  /** The maximum number of returned landing zone ARNs, which is one. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLandingzonesRequestSchema: Schema<ListLandingzonesRequest> =
  s.object<ListLandingzonesRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
