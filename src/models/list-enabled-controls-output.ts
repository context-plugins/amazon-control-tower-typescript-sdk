import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledControlSummarySchema, type EnabledControlSummary } from "./enabled-control-summary.js";

export type ListEnabledControlsOutput = {
  /**
   * Lists the controls enabled by Amazon Web Services Control Tower on the specified organizational
   * unit and the accounts it contains.
   */
  enabledControls: EnabledControlSummary[];
  /**
   * Retrieves the next page of results. If the string is empty, the response is the end of the
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnabledControlsOutputSchema: Schema<ListEnabledControlsOutput> =
  s.object<ListEnabledControlsOutput>(
    {
      enabledControls: s.array(s.lazy(() => enabledControlSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
