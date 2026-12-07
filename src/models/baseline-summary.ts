import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BaselineSummary = {
  /** The full ARN of a Baseline. */
  arn: string;
  /** The human-readable name of a Baseline. */
  name: string;
  /** A summary description of a Baseline. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const baselineSummarySchema: Schema<BaselineSummary> = s.object<BaselineSummary>(
  {
    arn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
