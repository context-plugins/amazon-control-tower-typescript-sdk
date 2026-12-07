import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledBaselineFilterSchema, type EnabledBaselineFilter } from "./enabled-baseline-filter.js";

export type ListEnabledBaselinesRequest = {
  filter?: EnabledBaselineFilter;
  /** A pagination token. */
  nextToken?: string;
  /** The maximum number of results to be shown. */
  maxResults?: number;
  /**
   * A value that can be set to include the child enabled baselines in responses. The default value
   * is false.
   */
  includeChildren?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnabledBaselinesRequestSchema: Schema<ListEnabledBaselinesRequest> =
  s.object<ListEnabledBaselinesRequest>(
    {
      filter: s.optional(s.lazy(() => enabledBaselineFilterSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      includeChildren: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
