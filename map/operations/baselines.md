<!-- Generated file — do not edit; regenerated with the SDK. -->

# Baselines — operations

Accessor: `client.baselines` · Source: `src/resources/baselines.ts` · 9 operations · Request and error types: namespace `Baselines`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-control-tower`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### disableBaseline

- **Signature**: `disableBaseline(request?: Baselines.DisableBaselineRequestParams, options?: RequestOptions): ApiPromise<DisableBaselineOutput, Baselines.DisableBaselineError>`
- **Wire**: `POST /disable-baseline`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisableBaselineOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Baselines.DisableBaselineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Baselines.DisableBaselineRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DisableBaselineRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisableBaselineRequest` | `disableBaselineRequestSchema` | `src/models/disable-baseline-request.ts` |
| `DisableBaselineOutput` | `disableBaselineOutputSchema` | `src/models/disable-baseline-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### enableBaseline

- **Signature**: `enableBaseline(request?: Baselines.EnableBaselineRequestParams, options?: RequestOptions): ApiPromise<EnableBaselineOutput, Baselines.EnableBaselineError>`
- **Wire**: `POST /enable-baseline`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EnableBaselineOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Baselines.EnableBaselineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Baselines.EnableBaselineRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EnableBaselineRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EnableBaselineRequest` | `enableBaselineRequestSchema` | `src/models/enable-baseline-request.ts` |
| `EnableBaselineOutput` | `enableBaselineOutputSchema` | `src/models/enable-baseline-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getBaseline

- **Signature**: `getBaseline(request?: Baselines.GetBaselineRequestParams, options?: RequestOptions): ApiPromise<GetBaselineOutput, Baselines.GetBaselineError>`
- **Wire**: `POST /get-baseline`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetBaselineOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Baselines.GetBaselineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Baselines.GetBaselineRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetBaselineRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBaselineRequest` | `getBaselineRequestSchema` | `src/models/get-baseline-request.ts` |
| `GetBaselineOutput` | `getBaselineOutputSchema` | `src/models/get-baseline-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getBaselineOperation

- **Signature**: `getBaselineOperation(request?: Baselines.GetBaselineOperationRequestParams, options?: RequestOptions): ApiPromise<GetBaselineOperationOutput, Baselines.GetBaselineOperationError>`
- **Wire**: `POST /get-baseline-operation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetBaselineOperationOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Baselines.GetBaselineOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Baselines.GetBaselineOperationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetBaselineOperationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBaselineOperationRequest` | `getBaselineOperationRequestSchema` | `src/models/get-baseline-operation-request.ts` |
| `GetBaselineOperationOutput` | `getBaselineOperationOutputSchema` | `src/models/get-baseline-operation-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEnabledBaseline

- **Signature**: `getEnabledBaseline(request?: Baselines.GetEnabledBaselineRequestParams, options?: RequestOptions): ApiPromise<GetEnabledBaselineOutput, Baselines.GetEnabledBaselineError>`
- **Wire**: `POST /get-enabled-baseline`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetEnabledBaselineOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Baselines.GetEnabledBaselineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Baselines.GetEnabledBaselineRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetEnabledBaselineRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEnabledBaselineRequest` | `getEnabledBaselineRequestSchema` | `src/models/get-enabled-baseline-request.ts` |
| `GetEnabledBaselineOutput` | `getEnabledBaselineOutputSchema` | `src/models/get-enabled-baseline-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listBaselines

- **Signature**: `listBaselines(request?: Baselines.ListBaselinesRequestParams, options?: RequestOptions): ApiPromise<ListBaselinesOutput, Baselines.ListBaselinesError>`
- **Wire**: `POST /list-baselines`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListBaselinesOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Baselines.ListBaselinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Baselines.ListBaselinesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListBaselinesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBaselinesRequest` | `listBaselinesRequestSchema` | `src/models/list-baselines-request.ts` |
| `ListBaselinesOutput` | `listBaselinesOutputSchema` | `src/models/list-baselines-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listEnabledBaselines

- **Signature**: `listEnabledBaselines(request?: Baselines.ListEnabledBaselinesRequestParams, options?: RequestOptions): ApiPromise<ListEnabledBaselinesOutput, Baselines.ListEnabledBaselinesError>`
- **Wire**: `POST /list-enabled-baselines`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListEnabledBaselinesOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Baselines.ListEnabledBaselinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Baselines.ListEnabledBaselinesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListEnabledBaselinesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEnabledBaselinesRequest` | `listEnabledBaselinesRequestSchema` | `src/models/list-enabled-baselines-request.ts` |
| `ListEnabledBaselinesOutput` | `listEnabledBaselinesOutputSchema` | `src/models/list-enabled-baselines-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### resetEnabledBaseline

- **Signature**: `resetEnabledBaseline(request?: Baselines.ResetEnabledBaselineRequestParams, options?: RequestOptions): ApiPromise<ResetEnabledBaselineOutput, Baselines.ResetEnabledBaselineError>`
- **Wire**: `POST /reset-enabled-baseline`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ResetEnabledBaselineOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Baselines.ResetEnabledBaselineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Baselines.ResetEnabledBaselineRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ResetEnabledBaselineRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResetEnabledBaselineRequest` | `resetEnabledBaselineRequestSchema` | `src/models/reset-enabled-baseline-request.ts` |
| `ResetEnabledBaselineOutput` | `resetEnabledBaselineOutputSchema` | `src/models/reset-enabled-baseline-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateEnabledBaseline

- **Signature**: `updateEnabledBaseline(request?: Baselines.UpdateEnabledBaselineRequestParams, options?: RequestOptions): ApiPromise<UpdateEnabledBaselineOutput, Baselines.UpdateEnabledBaselineError>`
- **Wire**: `POST /update-enabled-baseline`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEnabledBaselineOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Baselines.UpdateEnabledBaselineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Baselines.UpdateEnabledBaselineRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateEnabledBaselineRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateEnabledBaselineRequest` | `updateEnabledBaselineRequestSchema` | `src/models/update-enabled-baseline-request.ts` |
| `UpdateEnabledBaselineOutput` | `updateEnabledBaselineOutputSchema` | `src/models/update-enabled-baseline-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

