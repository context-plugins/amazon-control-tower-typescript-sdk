import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enabledBaselineParameterSchema,
  type EnabledBaselineParameter,
} from "./enabled-baseline-parameter.js";

export type EnableBaselineRequest = {
  /** The specific version to be enabled of the specified baseline. */
  baselineVersion: string;
  /**
   * A list of key-value objects that specify enablement parameters, where key is a string and value
   * is a document of any type.
   */
  parameters?: EnabledBaselineParameter[];
  /** The ARN of the baseline to be enabled. */
  baselineIdentifier: string;
  /**
   * The ARN of the target on which the baseline will be enabled. Only OUs are supported as targets.
   */
  targetIdentifier: string;
  /** Tags associated with input to EnableBaseline. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableBaselineRequestSchema: Schema<EnableBaselineRequest> = s.object<EnableBaselineRequest>(
  {
    baselineVersion: s.string(),
    parameters: s.optional(s.array(s.lazy(() => enabledBaselineParameterSchema))),
    baselineIdentifier: s.string(),
    targetIdentifier: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
