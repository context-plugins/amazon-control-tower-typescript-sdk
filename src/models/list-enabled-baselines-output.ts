import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledBaselineSummarySchema, type EnabledBaselineSummary } from "./enabled-baseline-summary.js";

export type ListEnabledBaselinesOutput = {
  /** Retuens a list of summaries of EnabledBaseline resources. */
  enabledBaselines: EnabledBaselineSummary[];
  /** A pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnabledBaselinesOutputSchema: Schema<ListEnabledBaselinesOutput> =
  s.object<ListEnabledBaselinesOutput>(
    {
      enabledBaselines: s.array(s.lazy(() => enabledBaselineSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
