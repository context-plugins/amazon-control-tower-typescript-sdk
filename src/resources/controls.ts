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
import { disableControlOutputSchema, type DisableControlOutput } from "../models/disable-control-output.js";
import {
  disableControlRequestSchema,
  type DisableControlRequest,
} from "../models/disable-control-request.js";
import { enableControlOutputSchema, type EnableControlOutput } from "../models/enable-control-output.js";
import { enableControlRequestSchema, type EnableControlRequest } from "../models/enable-control-request.js";
import {
  getControlOperationOutputSchema,
  type GetControlOperationOutput,
} from "../models/get-control-operation-output.js";
import {
  getEnabledControlOutputSchema,
  type GetEnabledControlOutput,
} from "../models/get-enabled-control-output.js";
import {
  getEnabledControlRequestSchema,
  type GetEnabledControlRequest,
} from "../models/get-enabled-control-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listControlOperationsOutputSchema,
  type ListControlOperationsOutput,
} from "../models/list-control-operations-output.js";
import {
  listControlOperationsRequestSchema,
  type ListControlOperationsRequest,
} from "../models/list-control-operations-request.js";
import {
  listEnabledControlsOutputSchema,
  type ListEnabledControlsOutput,
} from "../models/list-enabled-controls-output.js";
import {
  listEnabledControlsRequestSchema,
  type ListEnabledControlsRequest,
} from "../models/list-enabled-controls-request.js";
import {
  resetEnabledControlOutputSchema,
  type ResetEnabledControlOutput,
} from "../models/reset-enabled-control-output.js";
import {
  resetEnabledControlRequestSchema,
  type ResetEnabledControlRequest,
} from "../models/reset-enabled-control-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateEnabledControlOutputSchema,
  type UpdateEnabledControlOutput,
} from "../models/update-enabled-control-output.js";
import {
  updateEnabledControlRequestSchema,
  type UpdateEnabledControlRequest,
} from "../models/update-enabled-control-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Controls {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Disable Control
   *
   * @remarks
   * This API call turns off a control. It starts an asynchronous operation that deletes Amazon Web
   * Services resources on the specified organizational unit and the accounts it contains. The
   * resources will vary according to the control that you specify. For usage examples, see the
   * Controls Reference Guide .
   *
   * @returns Success
   *
   * @throws {@link Controls.DisableControlError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableControl(
    request: Controls.DisableControlRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DisableControlOutput, Controls.DisableControlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/disable-control"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => disableControlRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disableControlOutputSchema },
        errorFactory: Controls.DisableControlError,
      },
      options,
    );
  }

  /**
   * Enable Control
   *
   * @remarks
   * This API call activates a control. It starts an asynchronous operation that creates Amazon Web
   * Services resources on the specified organizational unit and the accounts it contains. The
   * resources created will vary according to the control that you specify. For usage examples, see
   * the Controls Reference Guide .
   *
   * @returns Success
   *
   * @throws {@link Controls.EnableControlError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableControl(
    request: Controls.EnableControlRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<EnableControlOutput, Controls.EnableControlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/enable-control"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => enableControlRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: enableControlOutputSchema },
        errorFactory: Controls.EnableControlError,
      },
      options,
    );
  }

  /**
   * Get Control Operation
   *
   * @remarks
   * Returns the status of a particular EnableControl or DisableControl operation. Displays a
   * message in case of error. Details for an operation are available for 90 days. For usage
   * examples, see the Controls Reference Guide .
   *
   * @returns Success
   *
   * @throws {@link Controls.GetControlOperationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getControlOperation(
    request: Controls.GetControlOperationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetControlOperationOutput, Controls.GetControlOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/get-control-operation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => disableControlOutputSchema)),
        },
      },
      {
        success: { kind: "json", schema: getControlOperationOutputSchema },
        errorFactory: Controls.GetControlOperationError,
      },
      options,
    );
  }

  /**
   * Get Enabled Control
   *
   * @remarks
   * Retrieves details about an enabled control. For usage examples, see the Controls Reference
   * Guide .
   *
   * @returns Success
   *
   * @throws {@link Controls.GetEnabledControlError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEnabledControl(
    request: Controls.GetEnabledControlRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetEnabledControlOutput, Controls.GetEnabledControlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/get-enabled-control"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getEnabledControlRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getEnabledControlOutputSchema },
        errorFactory: Controls.GetEnabledControlError,
      },
      options,
    );
  }

  /**
   * List Control Operations
   *
   * @remarks
   * Provides a list of operations in progress or queued. For usage examples, see
   * ListControlOperation examples.
   *
   * @returns Success
   *
   * @throws {@link Controls.ListControlOperationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listControlOperations(
    request: Controls.ListControlOperationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListControlOperationsOutput, Controls.ListControlOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/list-control-operations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listControlOperationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listControlOperationsOutputSchema },
        errorFactory: Controls.ListControlOperationsError,
      },
      options,
    );
  }

  /**
   * List Enabled Controls
   *
   * @remarks
   * Lists the controls enabled by Amazon Web Services Control Tower on the specified organizational
   * unit and the accounts it contains. For usage examples, see the Controls Reference Guide .
   *
   * @returns Success
   *
   * @throws {@link Controls.ListEnabledControlsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEnabledControls(
    request: Controls.ListEnabledControlsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListEnabledControlsOutput, Controls.ListEnabledControlsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/list-enabled-controls"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listEnabledControlsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listEnabledControlsOutputSchema },
        errorFactory: Controls.ListEnabledControlsError,
      },
      options,
    );
  }

  /**
   * Reset Enabled Control
   *
   * @remarks
   * Resets an enabled control. Does not work for controls implemented with SCPs.
   *
   * @returns Success
   *
   * @throws {@link Controls.ResetEnabledControlError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  resetEnabledControl(
    request: Controls.ResetEnabledControlRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ResetEnabledControlOutput, Controls.ResetEnabledControlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/reset-enabled-control"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resetEnabledControlRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: resetEnabledControlOutputSchema },
        errorFactory: Controls.ResetEnabledControlError,
      },
      options,
    );
  }

  /**
   * Update Enabled Control
   *
   * @remarks
   * Updates the configuration of an already enabled control. If the enabled control shows an
   * EnablementStatus of SUCCEEDED, supply parameters that are different from the currently
   * configured parameters. Otherwise, Amazon Web Services Control Tower will not accept the
   * request. If the enabled control shows an EnablementStatus of FAILED, Amazon Web Services
   * Control Tower updates the control to match any valid parameters that you supply. If the
   * DriftSummary status for the control shows as DRIFTED, you cannot call this API. Instead, you
   * can update the control by calling the ResetEnabledControl API. Alternatively, you can call
   * DisableControl and then call EnableControl again. Also, you can run an extending governance
   * operation to repair drift. For usage examples, see the Controls Reference Guide .
   *
   * @returns Success
   *
   * @throws {@link Controls.UpdateEnabledControlError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEnabledControl(
    request: Controls.UpdateEnabledControlRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateEnabledControlOutput, Controls.UpdateEnabledControlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/update-enabled-control"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateEnabledControlRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEnabledControlOutputSchema },
        errorFactory: Controls.UpdateEnabledControlError,
      },
      options,
    );
  }
}

export namespace Controls {
  export type DisableControlRequestParams = {
    body?: DisableControlRequest;
  };

  export class DisableControlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableControlError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type EnableControlRequestParams = {
    body?: EnableControlRequest;
  };

  export class EnableControlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableControlError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetControlOperationRequest = {
    body?: DisableControlOutput;
  };

  export class GetControlOperationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetControlOperationError> = [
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

  export type GetEnabledControlRequestParams = {
    body?: GetEnabledControlRequest;
  };

  export class GetEnabledControlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnabledControlError> = [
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

  export type ListControlOperationsRequestParams = {
    body?: ListControlOperationsRequest;
  };

  export class ListControlOperationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListControlOperationsError> = [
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

  export type ListEnabledControlsRequestParams = {
    body?: ListEnabledControlsRequest;
  };

  export class ListEnabledControlsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnabledControlsError> = [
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

  export type ResetEnabledControlRequestParams = {
    body?: ResetEnabledControlRequest;
  };

  export class ResetEnabledControlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResetEnabledControlError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateEnabledControlRequestParams = {
    body?: UpdateEnabledControlRequest;
  };

  export class UpdateEnabledControlError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEnabledControlError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
