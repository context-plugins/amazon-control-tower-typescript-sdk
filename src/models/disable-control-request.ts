import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableControlRequest = {
  /**
   * The ARN of the control. Only Strongly recommended and Elective controls are permitted, with the
   * exception of the Region deny control. For information on how to find the controlIdentifier, see
   * the overview page.
   */
  controlIdentifier?: string;
  /**
   * The ARN of the organizational unit. For information on how to find the targetIdentifier, see
   * the overview page.
   */
  targetIdentifier?: string;
  /**
   * The ARN of the enabled control to be disabled, which uniquely identifies the control instance
   * on the target organizational unit.
   */
  enabledControlIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableControlRequestSchema: Schema<DisableControlRequest> = s.object<DisableControlRequest>(
  {
    controlIdentifier: s.optional(s.string()),
    targetIdentifier: s.optional(s.string()),
    enabledControlIdentifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
