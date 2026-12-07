import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledControlFilterSchema, type EnabledControlFilter } from "./enabled-control-filter.js";

export type ListEnabledControlsRequest = {
  /**
   * The ARN of the target. The value depends on the target type: Organizational unit (OU) – Specify
   * the ARN of the OU. Account – Specify the ARN of the account. For information on how to find the
   * targetIdentifier, see the overview page.
   */
  targetIdentifier?: string;
  /** The token to continue the list from a previous API call with the same parameters. */
  nextToken?: string;
  /** How many results to return per API call. */
  maxResults?: number;
  filter?: EnabledControlFilter;
  /**
   * Specifies whether to include enabled controls from child organizational units and child
   * accounts in the response.
   */
  includeChildren?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnabledControlsRequestSchema: Schema<ListEnabledControlsRequest> =
  s.object<ListEnabledControlsRequest>(
    {
      targetIdentifier: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filter: s.optional(s.lazy(() => enabledControlFilterSchema)),
      includeChildren: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
