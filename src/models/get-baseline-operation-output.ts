import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baselineOperationSchema, type BaselineOperation } from "./baseline-operation.js";

export type GetBaselineOperationOutput = {
  baselineOperation: BaselineOperation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBaselineOperationOutputSchema: Schema<GetBaselineOperationOutput> =
  s.object<GetBaselineOperationOutput>(
    {
      baselineOperation: baselineOperationSchema,
    },
    { additionalProperties: s.json() },
  );
