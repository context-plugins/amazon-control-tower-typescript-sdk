import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlOperationFilterSchema, type ControlOperationFilter } from "./control-operation-filter.js";

export type ListControlOperationsRequest = {
  filter?: ControlOperationFilter;
  /** A pagination token. */
  nextToken?: string;
  /** The maximum number of results to be shown. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listControlOperationsRequestSchema: Schema<ListControlOperationsRequest> =
  s.object<ListControlOperationsRequest>(
    {
      filter: s.optional(s.lazy(() => controlOperationFilterSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
