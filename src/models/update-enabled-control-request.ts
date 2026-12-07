import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledControlParameterSchema, type EnabledControlParameter } from "./enabled-control-parameter.js";

export type UpdateEnabledControlRequest = {
  /** A key/value pair, where Key is of type String and Value is of type Document. */
  parameters: EnabledControlParameter[];
  /** The ARN of the enabled control that will be updated. */
  enabledControlIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEnabledControlRequestSchema: Schema<UpdateEnabledControlRequest> =
  s.object<UpdateEnabledControlRequest>(
    {
      parameters: s.array(s.lazy(() => enabledControlParameterSchema)),
      enabledControlIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
