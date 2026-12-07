import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { remediationTypeSchema, type RemediationType } from "./remediation-type.js";

export type UpdateLandingzoneRequest = {
  /** The landing zone version, for example, 3.2. */
  version: string;
  /**
   * Specifies the types of remediation actions to apply when updating the landing zone
   * configuration.
   */
  remediationTypes?: RemediationType[];
  /** The unique identifier of the landing zone. */
  landingZoneIdentifier: string;
  /**
   * The manifest file (JSON) is a text file that describes your Amazon Web Services resources. For
   * an example, review Launch your landing zone. The example manifest file contains each of the
   * available parameters. The schema for the landing zone's JSON manifest file is not published, by
   * design.
   */
  manifest?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLandingzoneRequestSchema: Schema<UpdateLandingzoneRequest> =
  s.object<UpdateLandingzoneRequest>(
    {
      version: s.string(),
      remediationTypes: s.optional(s.array(s.lazy(() => remediationTypeSchema))),
      landingZoneIdentifier: s.string(),
      manifest: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
