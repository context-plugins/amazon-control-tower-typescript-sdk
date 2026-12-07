import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createLandingZoneOutputSchema,
  type CreateLandingZoneOutput,
} from "../models/create-landing-zone-output.js";
import {
  createLandingzoneRequestSchema,
  type CreateLandingzoneRequest,
} from "../models/create-landingzone-request.js";
import {
  deleteLandingZoneOutputSchema,
  type DeleteLandingZoneOutput,
} from "../models/delete-landing-zone-output.js";
import {
  deleteLandingzoneRequestSchema,
  type DeleteLandingzoneRequest,
} from "../models/delete-landingzone-request.js";
import {
  getLandingZoneOperationOutputSchema,
  type GetLandingZoneOperationOutput,
} from "../models/get-landing-zone-operation-output.js";
import { getLandingZoneOutputSchema, type GetLandingZoneOutput } from "../models/get-landing-zone-output.js";
import {
  getLandingzoneOperationRequestSchema,
  type GetLandingzoneOperationRequest,
} from "../models/get-landingzone-operation-request.js";
import {
  getLandingzoneRequestSchema,
  type GetLandingzoneRequest,
} from "../models/get-landingzone-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listLandingZoneOperationsOutputSchema,
  type ListLandingZoneOperationsOutput,
} from "../models/list-landing-zone-operations-output.js";
import {
  listLandingZonesOutputSchema,
  type ListLandingZonesOutput,
} from "../models/list-landing-zones-output.js";
import {
  listLandingzoneOperationsRequestSchema,
  type ListLandingzoneOperationsRequest,
} from "../models/list-landingzone-operations-request.js";
import {
  listLandingzonesRequestSchema,
  type ListLandingzonesRequest,
} from "../models/list-landingzones-request.js";
import {
  resetLandingZoneOutputSchema,
  type ResetLandingZoneOutput,
} from "../models/reset-landing-zone-output.js";
import {
  resetLandingzoneRequestSchema,
  type ResetLandingzoneRequest,
} from "../models/reset-landingzone-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateLandingZoneOutputSchema,
  type UpdateLandingZoneOutput,
} from "../models/update-landing-zone-output.js";
import {
  updateLandingzoneRequestSchema,
  type UpdateLandingzoneRequest,
} from "../models/update-landingzone-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class LandingZones {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Landing Zone
   *
   * @remarks
   * Creates a new landing zone. This API call starts an asynchronous operation that creates and
   * configures a landing zone, based on the parameters specified in the manifest JSON file.
   *
   * @returns Success
   *
   * @throws {@link LandingZones.CreateLandingZoneError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLandingZone(
    request: LandingZones.CreateLandingZoneRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateLandingZoneOutput, LandingZones.CreateLandingZoneError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/create-landingzone"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createLandingzoneRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLandingZoneOutputSchema },
        errorFactory: LandingZones.CreateLandingZoneError,
      },
      options,
    );
  }

  /**
   * Delete Landing Zone
   *
   * @remarks
   * Decommissions a landing zone. This API call starts an asynchronous operation that deletes
   * Amazon Web Services Control Tower resources deployed in accounts managed by Amazon Web Services
   * Control Tower. Decommissioning a landing zone is a process with significant consequences, and
   * it cannot be undone. We strongly recommend that you perform this decommissioning process only
   * if you intend to stop using your landing zone.
   *
   * @returns Success
   *
   * @throws {@link LandingZones.DeleteLandingZoneError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLandingZone(
    request: LandingZones.DeleteLandingZoneRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeleteLandingZoneOutput, LandingZones.DeleteLandingZoneError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/delete-landingzone"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteLandingzoneRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteLandingZoneOutputSchema },
        errorFactory: LandingZones.DeleteLandingZoneError,
      },
      options,
    );
  }

  /**
   * Get Landing Zone
   *
   * @remarks
   * Returns details about the landing zone. Displays a message in case of error.
   *
   * @returns Success
   *
   * @throws {@link LandingZones.GetLandingZoneError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLandingZone(
    request: LandingZones.GetLandingZoneRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetLandingZoneOutput, LandingZones.GetLandingZoneError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/get-landingzone"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getLandingzoneRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getLandingZoneOutputSchema },
        errorFactory: LandingZones.GetLandingZoneError,
      },
      options,
    );
  }

  /**
   * Get Landing Zone Operation
   *
   * @remarks
   * Returns the status of the specified landing zone operation. Details for an operation are
   * available for 90 days.
   *
   * @returns Success
   *
   * @throws {@link LandingZones.GetLandingZoneOperationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getLandingZoneOperation(
    request: LandingZones.GetLandingZoneOperationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetLandingZoneOperationOutput, LandingZones.GetLandingZoneOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/get-landingzone-operation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getLandingzoneOperationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getLandingZoneOperationOutputSchema },
        errorFactory: LandingZones.GetLandingZoneOperationError,
      },
      options,
    );
  }

  /**
   * List Landing Zone Operations
   *
   * @remarks
   * Lists all landing zone operations from the past 90 days. Results are sorted by time, with the
   * most recent operation first.
   *
   * @returns Success
   *
   * @throws {@link LandingZones.ListLandingZoneOperationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLandingZoneOperations(
    request: LandingZones.ListLandingZoneOperationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListLandingZoneOperationsOutput, LandingZones.ListLandingZoneOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/list-landingzone-operations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listLandingzoneOperationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listLandingZoneOperationsOutputSchema },
        errorFactory: LandingZones.ListLandingZoneOperationsError,
      },
      options,
    );
  }

  /**
   * List Landing Zones
   *
   * @remarks
   * Returns the landing zone ARN for the landing zone deployed in your managed account. This API
   * also creates an ARN for existing accounts that do not yet have a landing zone ARN. Returns one
   * landing zone ARN.
   *
   * @returns Success
   *
   * @throws {@link LandingZones.ListLandingZonesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLandingZones(
    request: LandingZones.ListLandingZonesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListLandingZonesOutput, LandingZones.ListLandingZonesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/list-landingzones"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listLandingzonesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listLandingZonesOutputSchema },
        errorFactory: LandingZones.ListLandingZonesError,
      },
      options,
    );
  }

  /**
   * Reset Landing Zone
   *
   * @remarks
   * This API call resets a landing zone. It starts an asynchronous operation that resets the
   * landing zone to the parameters specified in the original configuration, which you specified in
   * the manifest file. Nothing in the manifest file's original landing zone configuration is
   * changed during the reset process, by default. This API is not the same as a rollback of a
   * landing zone version, which is not a supported operation.
   *
   * @returns Success
   *
   * @throws {@link LandingZones.ResetLandingZoneError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  resetLandingZone(
    request: LandingZones.ResetLandingZoneRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ResetLandingZoneOutput, LandingZones.ResetLandingZoneError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/reset-landingzone"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resetLandingzoneRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: resetLandingZoneOutputSchema },
        errorFactory: LandingZones.ResetLandingZoneError,
      },
      options,
    );
  }

  /**
   * Update Landing Zone
   *
   * @remarks
   * This API call updates the landing zone. It starts an asynchronous operation that updates the
   * landing zone based on the new landing zone version, or on the changed parameters specified in
   * the updated manifest file.
   *
   * @returns Success
   *
   * @throws {@link LandingZones.UpdateLandingZoneError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLandingZone(
    request: LandingZones.UpdateLandingZoneRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateLandingZoneOutput, LandingZones.UpdateLandingZoneError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/update-landingzone"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateLandingzoneRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateLandingZoneOutputSchema },
        errorFactory: LandingZones.UpdateLandingZoneError,
      },
      options,
    );
  }
}

export namespace LandingZones {
  export type CreateLandingZoneRequest = {
    body?: CreateLandingzoneRequest;
  };

  export class CreateLandingZoneError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLandingZoneError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteLandingZoneRequest = {
    body?: DeleteLandingzoneRequest;
  };

  export class DeleteLandingZoneError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLandingZoneError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetLandingZoneRequest = {
    body?: GetLandingzoneRequest;
  };

  export class GetLandingZoneError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLandingZoneError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetLandingZoneOperationRequest = {
    body?: GetLandingzoneOperationRequest;
  };

  export class GetLandingZoneOperationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLandingZoneOperationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListLandingZoneOperationsRequest = {
    body?: ListLandingzoneOperationsRequest;
  };

  export class ListLandingZoneOperationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLandingZoneOperationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListLandingZonesRequest = {
    body?: ListLandingzonesRequest;
  };

  export class ListLandingZonesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLandingZonesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ResetLandingZoneRequest = {
    body?: ResetLandingzoneRequest;
  };

  export class ResetLandingZoneError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResetLandingZoneError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateLandingZoneRequest = {
    body?: UpdateLandingzoneRequest;
  };

  export class UpdateLandingZoneError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLandingZoneError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
