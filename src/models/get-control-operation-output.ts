import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlOperationSchema, type ControlOperation } from "./control-operation.js";

export type GetControlOperationOutput = {
  controlOperation: ControlOperation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getControlOperationOutputSchema: Schema<GetControlOperationOutput> =
  s.object<GetControlOperationOutput>(
    {
      controlOperation: controlOperationSchema,
    },
    { additionalProperties: s.json() },
  );
