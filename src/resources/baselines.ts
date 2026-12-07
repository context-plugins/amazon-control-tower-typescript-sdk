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
  disableBaselineOutputSchema,
  type DisableBaselineOutput,
} from "../models/disable-baseline-output.js";
import {
  disableBaselineRequestSchema,
  type DisableBaselineRequest,
} from "../models/disable-baseline-request.js";
import { enableBaselineOutputSchema, type EnableBaselineOutput } from "../models/enable-baseline-output.js";
import {
  enableBaselineRequestSchema,
  type EnableBaselineRequest,
} from "../models/enable-baseline-request.js";
import {
  getBaselineOperationOutputSchema,
  type GetBaselineOperationOutput,
} from "../models/get-baseline-operation-output.js";
import {
  getBaselineOperationRequestSchema,
  type GetBaselineOperationRequest,
} from "../models/get-baseline-operation-request.js";
import { getBaselineOutputSchema, type GetBaselineOutput } from "../models/get-baseline-output.js";
import { getBaselineRequestSchema, type GetBaselineRequest } from "../models/get-baseline-request.js";
import {
  getEnabledBaselineOutputSchema,
  type GetEnabledBaselineOutput,
} from "../models/get-enabled-baseline-output.js";
import {
  getEnabledBaselineRequestSchema,
  type GetEnabledBaselineRequest,
} from "../models/get-enabled-baseline-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listBaselinesOutputSchema, type ListBaselinesOutput } from "../models/list-baselines-output.js";
import { listBaselinesRequestSchema, type ListBaselinesRequest } from "../models/list-baselines-request.js";
import {
  listEnabledBaselinesOutputSchema,
  type ListEnabledBaselinesOutput,
} from "../models/list-enabled-baselines-output.js";
import {
  listEnabledBaselinesRequestSchema,
  type ListEnabledBaselinesRequest,
} from "../models/list-enabled-baselines-request.js";
import {
  resetEnabledBaselineOutputSchema,
  type ResetEnabledBaselineOutput,
} from "../models/reset-enabled-baseline-output.js";
import {
  resetEnabledBaselineRequestSchema,
  type ResetEnabledBaselineRequest,
} from "../models/reset-enabled-baseline-request.js";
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
  updateEnabledBaselineOutputSchema,
  type UpdateEnabledBaselineOutput,
} from "../models/update-enabled-baseline-output.js";
import {
  updateEnabledBaselineRequestSchema,
  type UpdateEnabledBaselineRequest,
} from "../models/update-enabled-baseline-request.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Baselines {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Disable Baseline
   *
   * @remarks
   * Disable an EnabledBaseline resource on the specified Target. This API starts an asynchronous
   * operation to remove all resources deployed as part of the baseline enablement. The resource
   * will vary depending on the enabled baseline. For usage examples, see the Amazon Web Services
   * Control Tower User Guide .
   *
   * @returns Success
   *
   * @throws {@link Baselines.DisableBaselineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableBaseline(
    request: Baselines.DisableBaselineRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DisableBaselineOutput, Baselines.DisableBaselineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/disable-baseline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => disableBaselineRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disableBaselineOutputSchema },
        errorFactory: Baselines.DisableBaselineError,
      },
      options,
    );
  }

  /**
   * Enable Baseline
   *
   * @remarks
   * Enable (apply) a Baseline to a Target. This API starts an asynchronous operation to deploy
   * resources specified by the Baseline to the specified Target. For usage examples, see the Amazon
   * Web Services Control Tower User Guide .
   *
   * @returns Success
   *
   * @throws {@link Baselines.EnableBaselineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableBaseline(
    request: Baselines.EnableBaselineRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<EnableBaselineOutput, Baselines.EnableBaselineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/enable-baseline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => enableBaselineRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: enableBaselineOutputSchema },
        errorFactory: Baselines.EnableBaselineError,
      },
      options,
    );
  }

  /**
   * Get Baseline
   *
   * @remarks
   * Retrieve details about an existing Baseline resource by specifying its identifier. For usage
   * examples, see the Amazon Web Services Control Tower User Guide .
   *
   * @returns Success
   *
   * @throws {@link Baselines.GetBaselineError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBaseline(
    request: Baselines.GetBaselineRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetBaselineOutput, Baselines.GetBaselineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/get-baseline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getBaselineRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getBaselineOutputSchema },
        errorFactory: Baselines.GetBaselineError,
      },
      options,
    );
  }

  /**
   * Get Baseline Operation
   *
   * @remarks
   * Returns the details of an asynchronous baseline operation, as initiated by any of these APIs:
   * EnableBaseline, DisableBaseline, UpdateEnabledBaseline, ResetEnabledBaseline. A status message
   * is displayed in case of operation failure. For usage examples, see the Amazon Web Services
   * Control Tower User Guide .
   *
   * @returns Success
   *
   * @throws {@link Baselines.GetBaselineOperationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getBaselineOperation(
    request: Baselines.GetBaselineOperationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetBaselineOperationOutput, Baselines.GetBaselineOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/get-baseline-operation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getBaselineOperationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getBaselineOperationOutputSchema },
        errorFactory: Baselines.GetBaselineOperationError,
      },
      options,
    );
  }

  /**
   * Get Enabled Baseline
   *
   * @remarks
   * Retrieve details of an EnabledBaseline resource by specifying its identifier.
   *
   * @returns Success
   *
   * @throws {@link Baselines.GetEnabledBaselineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEnabledBaseline(
    request: Baselines.GetEnabledBaselineRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetEnabledBaselineOutput, Baselines.GetEnabledBaselineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/get-enabled-baseline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getEnabledBaselineRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getEnabledBaselineOutputSchema },
        errorFactory: Baselines.GetEnabledBaselineError,
      },
      options,
    );
  }

  /**
   * List Baselines
   *
   * @remarks
   * Returns a summary list of all available baselines. For usage examples, see the Amazon Web
   * Services Control Tower User Guide .
   *
   * @returns Success
   *
   * @throws {@link Baselines.ListBaselinesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listBaselines(
    request: Baselines.ListBaselinesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListBaselinesOutput, Baselines.ListBaselinesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/list-baselines"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listBaselinesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listBaselinesOutputSchema },
        errorFactory: Baselines.ListBaselinesError,
      },
      options,
    );
  }

  /**
   * List Enabled Baselines
   *
   * @remarks
   * Returns a list of summaries describing EnabledBaseline resources. You can filter the list by
   * the corresponding Baseline or Target of the EnabledBaseline resources. For usage examples, see
   * the Amazon Web Services Control Tower User Guide .
   *
   * @returns Success
   *
   * @throws {@link Baselines.ListEnabledBaselinesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEnabledBaselines(
    request: Baselines.ListEnabledBaselinesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListEnabledBaselinesOutput, Baselines.ListEnabledBaselinesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/list-enabled-baselines"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listEnabledBaselinesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listEnabledBaselinesOutputSchema },
        errorFactory: Baselines.ListEnabledBaselinesError,
      },
      options,
    );
  }

  /**
   * Reset Enabled Baseline
   *
   * @remarks
   * Re-enables an EnabledBaseline resource. For example, this API can re-apply the existing
   * Baseline after a new member account is moved to the target OU. For usage examples, see the
   * Amazon Web Services Control Tower User Guide .
   *
   * @returns Success
   *
   * @throws {@link Baselines.ResetEnabledBaselineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  resetEnabledBaseline(
    request: Baselines.ResetEnabledBaselineRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ResetEnabledBaselineOutput, Baselines.ResetEnabledBaselineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/reset-enabled-baseline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => resetEnabledBaselineRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: resetEnabledBaselineOutputSchema },
        errorFactory: Baselines.ResetEnabledBaselineError,
      },
      options,
    );
  }

  /**
   * Update Enabled Baseline
   *
   * @remarks
   * Updates an EnabledBaseline resource's applied parameters or version. For usage examples, see
   * the Amazon Web Services Control Tower User Guide .
   *
   * @returns Success
   *
   * @throws {@link Baselines.UpdateEnabledBaselineError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonControlTowerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEnabledBaseline(
    request: Baselines.UpdateEnabledBaselineRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateEnabledBaselineOutput, Baselines.UpdateEnabledBaselineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/update-enabled-baseline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateEnabledBaselineRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEnabledBaselineOutputSchema },
        errorFactory: Baselines.UpdateEnabledBaselineError,
      },
      options,
    );
  }
}

export namespace Baselines {
  export type DisableBaselineRequestParams = {
    body?: DisableBaselineRequest;
  };

  export class DisableBaselineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableBaselineError> = [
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

  export type EnableBaselineRequestParams = {
    body?: EnableBaselineRequest;
  };

  export class EnableBaselineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableBaselineError> = [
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

  export type GetBaselineRequestParams = {
    body?: GetBaselineRequest;
  };

  export class GetBaselineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBaselineError> = [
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

  export type GetBaselineOperationRequestParams = {
    body?: GetBaselineOperationRequest;
  };

  export class GetBaselineOperationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBaselineOperationError> = [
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

  export type GetEnabledBaselineRequestParams = {
    body?: GetEnabledBaselineRequest;
  };

  export class GetEnabledBaselineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnabledBaselineError> = [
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

  export type ListBaselinesRequestParams = {
    body?: ListBaselinesRequest;
  };

  export class ListBaselinesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBaselinesError> = [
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

  export type ListEnabledBaselinesRequestParams = {
    body?: ListEnabledBaselinesRequest;
  };

  export class ListEnabledBaselinesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnabledBaselinesError> = [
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

  export type ResetEnabledBaselineRequestParams = {
    body?: ResetEnabledBaselineRequest;
  };

  export class ResetEnabledBaselineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResetEnabledBaselineError> = [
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

  export type UpdateEnabledBaselineRequestParams = {
    body?: UpdateEnabledBaselineRequest;
  };

  export class UpdateEnabledBaselineError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEnabledBaselineError> = [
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
