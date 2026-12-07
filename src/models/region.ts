import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Region = {
  /** The Amazon Web Services Region name. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionSchema: Schema<Region> = s.object<Region>(
  {
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
