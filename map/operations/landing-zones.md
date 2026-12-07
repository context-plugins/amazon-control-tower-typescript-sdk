<!-- Generated file — do not edit; regenerated with the SDK. -->

# LandingZones — operations

Accessor: `client.landingZones` · Source: `src/resources/landing-zones.ts` · 8 operations · Request and error types: namespace `LandingZones`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-control-tower`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLandingZone

- **Signature**: `createLandingZone(request?: LandingZones.CreateLandingZoneRequest, options?: RequestOptions): ApiPromise<CreateLandingZoneOutput, LandingZones.CreateLandingZoneError>`
- **Wire**: `POST /create-landingzone`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateLandingZoneOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `LandingZones.CreateLandingZoneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LandingZones.CreateLandingZoneRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateLandingzoneRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateLandingzoneRequest` | `createLandingzoneRequestSchema` | `src/models/create-landingzone-request.ts` |
| `CreateLandingZoneOutput` | `createLandingZoneOutputSchema` | `src/models/create-landing-zone-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteLandingZone

- **Signature**: `deleteLandingZone(request?: LandingZones.DeleteLandingZoneRequest, options?: RequestOptions): ApiPromise<DeleteLandingZoneOutput, LandingZones.DeleteLandingZoneError>`
- **Wire**: `POST /delete-landingzone`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteLandingZoneOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `LandingZones.DeleteLandingZoneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LandingZones.DeleteLandingZoneRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteLandingzoneRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteLandingzoneRequest` | `deleteLandingzoneRequestSchema` | `src/models/delete-landingzone-request.ts` |
| `DeleteLandingZoneOutput` | `deleteLandingZoneOutputSchema` | `src/models/delete-landing-zone-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getLandingZone

- **Signature**: `getLandingZone(request?: LandingZones.GetLandingZoneRequest, options?: RequestOptions): ApiPromise<GetLandingZoneOutput, LandingZones.GetLandingZoneError>`
- **Wire**: `POST /get-landingzone`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetLandingZoneOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `LandingZones.GetLandingZoneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LandingZones.GetLandingZoneRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetLandingzoneRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLandingzoneRequest` | `getLandingzoneRequestSchema` | `src/models/get-landingzone-request.ts` |
| `GetLandingZoneOutput` | `getLandingZoneOutputSchema` | `src/models/get-landing-zone-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getLandingZoneOperation

- **Signature**: `getLandingZoneOperation(request?: LandingZones.GetLandingZoneOperationRequest, options?: RequestOptions): ApiPromise<GetLandingZoneOperationOutput, LandingZones.GetLandingZoneOperationError>`
- **Wire**: `POST /get-landingzone-operation`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetLandingZoneOperationOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `LandingZones.GetLandingZoneOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LandingZones.GetLandingZoneOperationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetLandingzoneOperationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetLandingzoneOperationRequest` | `getLandingzoneOperationRequestSchema` | `src/models/get-landingzone-operation-request.ts` |
| `GetLandingZoneOperationOutput` | `getLandingZoneOperationOutputSchema` | `src/models/get-landing-zone-operation-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listLandingZoneOperations

- **Signature**: `listLandingZoneOperations(request?: LandingZones.ListLandingZoneOperationsRequest, options?: RequestOptions): ApiPromise<ListLandingZoneOperationsOutput, LandingZones.ListLandingZoneOperationsError>`
- **Wire**: `POST /list-landingzone-operations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListLandingZoneOperationsOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `LandingZones.ListLandingZoneOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LandingZones.ListLandingZoneOperationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListLandingzoneOperationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLandingzoneOperationsRequest` | `listLandingzoneOperationsRequestSchema` | `src/models/list-landingzone-operations-request.ts` |
| `ListLandingZoneOperationsOutput` | `listLandingZoneOperationsOutputSchema` | `src/models/list-landing-zone-operations-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listLandingZones

- **Signature**: `listLandingZones(request?: LandingZones.ListLandingZonesRequest, options?: RequestOptions): ApiPromise<ListLandingZonesOutput, LandingZones.ListLandingZonesError>`
- **Wire**: `POST /list-landingzones`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListLandingZonesOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `LandingZones.ListLandingZonesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LandingZones.ListLandingZonesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListLandingzonesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListLandingzonesRequest` | `listLandingzonesRequestSchema` | `src/models/list-landingzones-request.ts` |
| `ListLandingZonesOutput` | `listLandingZonesOutputSchema` | `src/models/list-landing-zones-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### resetLandingZone

- **Signature**: `resetLandingZone(request?: LandingZones.ResetLandingZoneRequest, options?: RequestOptions): ApiPromise<ResetLandingZoneOutput, LandingZones.ResetLandingZoneError>`
- **Wire**: `POST /reset-landingzone`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ResetLandingZoneOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `LandingZones.ResetLandingZoneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LandingZones.ResetLandingZoneRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ResetLandingzoneRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResetLandingzoneRequest` | `resetLandingzoneRequestSchema` | `src/models/reset-landingzone-request.ts` |
| `ResetLandingZoneOutput` | `resetLandingZoneOutputSchema` | `src/models/reset-landing-zone-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateLandingZone

- **Signature**: `updateLandingZone(request?: LandingZones.UpdateLandingZoneRequest, options?: RequestOptions): ApiPromise<UpdateLandingZoneOutput, LandingZones.UpdateLandingZoneError>`
- **Wire**: `POST /update-landingzone`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateLandingZoneOutput`
- **Error**: `AmazonControlTowerError` with `kind: "api"`, an instance of `LandingZones.UpdateLandingZoneError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LandingZones.UpdateLandingZoneRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateLandingzoneRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateLandingzoneRequest` | `updateLandingzoneRequestSchema` | `src/models/update-landingzone-request.ts` |
| `UpdateLandingZoneOutput` | `updateLandingZoneOutputSchema` | `src/models/update-landing-zone-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

