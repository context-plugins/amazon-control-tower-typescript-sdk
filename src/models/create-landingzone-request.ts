import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { remediationTypeSchema, type RemediationType } from "./remediation-type.js";

export type CreateLandingzoneRequest = {
  /** The landing zone version, for example, 3.0. */
  version: string;
  /**
   * Specifies the types of remediation actions to apply when creating the landing zone, such as
   * automatic drift correction or compliance enforcement.
   */
  remediationTypes?: RemediationType[];
  /** Tags to be applied to the landing zone. */
  tags?: Record<string, string>;
  /**
   * The manifest JSON file is a text file that describes your Amazon Web Services resources. For
   * examples, review Launch your landing zone.
   */
  manifest?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLandingzoneRequestSchema: Schema<CreateLandingzoneRequest> =
  s.object<CreateLandingzoneRequest>(
    {
      version: s.string(),
      remediationTypes: s.optional(s.array(s.lazy(() => remediationTypeSchema))),
      tags: s.optional(s.record(s.string(), s.string())),
      manifest: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
