import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledControlParameterSchema, type EnabledControlParameter } from "./enabled-control-parameter.js";

export type EnableControlRequest = {
  /**
   * The ARN of the control. Only Strongly recommended and Elective controls are permitted, with the
   * exception of the Region deny control. For information on how to find the controlIdentifier, see
   * the overview page.
   */
  controlIdentifier: string;
  /**
   * The ARN of the organizational unit. For information on how to find the targetIdentifier, see
   * the overview page.
   */
  targetIdentifier: string;
  /** Tags to be applied to the EnabledControl resource. */
  tags?: Record<string, string>;
  /**
   * A list of input parameter values, which are specified to configure the control when you enable
   * it.
   */
  parameters?: EnabledControlParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableControlRequestSchema: Schema<EnableControlRequest> = s.object<EnableControlRequest>(
  {
    controlIdentifier: s.string(),
    targetIdentifier: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    parameters: s.optional(s.array(s.lazy(() => enabledControlParameterSchema))),
  },
  { additionalProperties: s.json() },
);
