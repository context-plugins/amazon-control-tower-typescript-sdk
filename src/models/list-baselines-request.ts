import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListBaselinesRequest = {
  /** A pagination token. */
  nextToken?: string;
  /** The maximum number of results to be shown. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBaselinesRequestSchema: Schema<ListBaselinesRequest> = s.object<ListBaselinesRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
