import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { controlOperationSummarySchema, type ControlOperationSummary } from "./control-operation-summary.js";

export type ListControlOperationsOutput = {
  /** Returns a list of output from control operations. */
  controlOperations: ControlOperationSummary[];
  /** A pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listControlOperationsOutputSchema: Schema<ListControlOperationsOutput> =
  s.object<ListControlOperationsOutput>(
    {
      controlOperations: s.array(s.lazy(() => controlOperationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
