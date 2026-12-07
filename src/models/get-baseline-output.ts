import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBaselineOutput = {
  /** The baseline ARN. */
  arn: string;
  /** A user-friendly name for the baseline. */
  name: string;
  /** A description of the baseline. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBaselineOutputSchema: Schema<GetBaselineOutput> = s.object<GetBaselineOutput>(
  {
    arn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
