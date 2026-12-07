import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baselineSummarySchema, type BaselineSummary } from "./baseline-summary.js";

export type ListBaselinesOutput = {
  /** A list of Baseline object details. */
  baselines: BaselineSummary[];
  /** A pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBaselinesOutputSchema: Schema<ListBaselinesOutput> = s.object<ListBaselinesOutput>(
  {
    baselines: s.array(s.lazy(() => baselineSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
