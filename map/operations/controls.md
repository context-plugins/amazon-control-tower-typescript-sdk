<!-- Generated file — do not edit; regenerated with the SDK. -->

# Controls — operations

Accessor: `client.controls` · Source: `src/resources/controls.ts` · 8 operations · Request and error types: namespace `Controls`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-control-tower`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### disableControl

- **Signature**: `disableControl(request?: Controls.DisableControlRequestParams, options?: RequestOptions): ApiPromise<DisableControlOutput, Controls.DisableControlError>`
- **Wire**: `POST /disable-control`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisableControlOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Controls.DisableControlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.DisableControlRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DisableControlRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisableControlRequest` | `disableControlRequestSchema` | `src/models/disable-control-request.ts` |
| `DisableControlOutput` | `disableControlOutputSchema` | `src/models/disable-control-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### enableControl

- **Signature**: `enableControl(request?: Controls.EnableControlRequestParams, options?: RequestOptions): ApiPromise<EnableControlOutput, Controls.EnableControlError>`
- **Wire**: `POST /enable-control`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EnableControlOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Controls.EnableControlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.EnableControlRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EnableControlRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EnableControlRequest` | `enableControlRequestSchema` | `src/models/enable-control-request.ts` |
| `EnableControlOutput` | `enableControlOutputSchema` | `src/models/enable-control-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getControlOperation

- **Signature**: `getControlOperation(request?: Controls.GetControlOperationRequest, options?: RequestOptions): ApiPromise<GetControlOperationOutput, Controls.GetControlOperationError>`
- **Wire**: `POST /get-control-operation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetControlOperationOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Controls.GetControlOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.GetControlOperationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DisableControlOutput` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisableControlOutput` | `disableControlOutputSchema` | `src/models/disable-control-output.ts` |
| `GetControlOperationOutput` | `getControlOperationOutputSchema` | `src/models/get-control-operation-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getEnabledControl

- **Signature**: `getEnabledControl(request?: Controls.GetEnabledControlRequestParams, options?: RequestOptions): ApiPromise<GetEnabledControlOutput, Controls.GetEnabledControlError>`
- **Wire**: `POST /get-enabled-control`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetEnabledControlOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Controls.GetEnabledControlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.GetEnabledControlRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetEnabledControlRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEnabledControlRequest` | `getEnabledControlRequestSchema` | `src/models/get-enabled-control-request.ts` |
| `GetEnabledControlOutput` | `getEnabledControlOutputSchema` | `src/models/get-enabled-control-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listControlOperations

- **Signature**: `listControlOperations(request?: Controls.ListControlOperationsRequestParams, options?: RequestOptions): ApiPromise<ListControlOperationsOutput, Controls.ListControlOperationsError>`
- **Wire**: `POST /list-control-operations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListControlOperationsOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Controls.ListControlOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.ListControlOperationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListControlOperationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListControlOperationsRequest` | `listControlOperationsRequestSchema` | `src/models/list-control-operations-request.ts` |
| `ListControlOperationsOutput` | `listControlOperationsOutputSchema` | `src/models/list-control-operations-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listEnabledControls

- **Signature**: `listEnabledControls(request?: Controls.ListEnabledControlsRequestParams, options?: RequestOptions): ApiPromise<ListEnabledControlsOutput, Controls.ListEnabledControlsError>`
- **Wire**: `POST /list-enabled-controls`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListEnabledControlsOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Controls.ListEnabledControlsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.ListEnabledControlsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListEnabledControlsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEnabledControlsRequest` | `listEnabledControlsRequestSchema` | `src/models/list-enabled-controls-request.ts` |
| `ListEnabledControlsOutput` | `listEnabledControlsOutputSchema` | `src/models/list-enabled-controls-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### resetEnabledControl

- **Signature**: `resetEnabledControl(request?: Controls.ResetEnabledControlRequestParams, options?: RequestOptions): ApiPromise<ResetEnabledControlOutput, Controls.ResetEnabledControlError>`
- **Wire**: `POST /reset-enabled-control`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ResetEnabledControlOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Controls.ResetEnabledControlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.ResetEnabledControlRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ResetEnabledControlRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResetEnabledControlRequest` | `resetEnabledControlRequestSchema` | `src/models/reset-enabled-control-request.ts` |
| `ResetEnabledControlOutput` | `resetEnabledControlOutputSchema` | `src/models/reset-enabled-control-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateEnabledControl

- **Signature**: `updateEnabledControl(request?: Controls.UpdateEnabledControlRequestParams, options?: RequestOptions): ApiPromise<UpdateEnabledControlOutput, Controls.UpdateEnabledControlError>`
- **Wire**: `POST /update-enabled-control`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEnabledControlOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `Controls.UpdateEnabledControlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Controls.UpdateEnabledControlRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateEnabledControlRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateEnabledControlRequest` | `updateEnabledControlRequestSchema` | `src/models/update-enabled-control-request.ts` |
| `UpdateEnabledControlOutput` | `updateEnabledControlOutputSchema` | `src/models/update-enabled-control-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

