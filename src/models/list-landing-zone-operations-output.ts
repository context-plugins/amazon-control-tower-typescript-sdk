import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  landingZoneOperationSummarySchema,
  type LandingZoneOperationSummary,
} from "./landing-zone-operation-summary.js";

export type ListLandingZoneOperationsOutput = {
  /** Lists landing zone operations. */
  landingZoneOperations: LandingZoneOperationSummary[];
  /**
   * Retrieves the next page of results. If the string is empty, the response is the end of the
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLandingZoneOperationsOutputSchema: Schema<ListLandingZoneOperationsOutput> =
  s.object<ListLandingZoneOperationsOutput>(
    {
      landingZoneOperations: s.array(s.lazy(() => landingZoneOperationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
