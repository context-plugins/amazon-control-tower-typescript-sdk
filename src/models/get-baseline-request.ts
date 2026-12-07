import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBaselineRequest = {
  /** The ARN of the Baseline resource to be retrieved. */
  baselineIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBaselineRequestSchema: Schema<GetBaselineRequest> = s.object<GetBaselineRequest>(
  {
    baselineIdentifier: s.string(),
  },
  { additionalProperties: s.json() },
);
