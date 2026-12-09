<!-- Generated file — do not edit; regenerated with the SDK. -->

# Profiles — operations

Accessor: `client.profiles` · Source: `src/resources/profiles.ts` · 5 operations · Request and error types: namespace `Profiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `browser-use`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProfileProfilesPost

- **Signature**: `createProfileProfilesPost(request?: Profiles.CreateProfileProfilesPostRequest, options?: RequestOptions): ApiPromise<ProfilesResponseWithId, Profiles.CreateProfileProfilesPostError>`
- **Wire**: `POST /profiles`
- **Auth**: `apiKeyHeader`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfilesResponseWithId`
- **Error**: `BrowserUseError` with `kind: "api"`, an instance of `Profiles.CreateProfileProfilesPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"profiles402ErrorCreateProfileProfilesPost"` [402] `Profiles402ErrorCreateProfileProfilesPost` · `"validationError"` [422] `ValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.CreateProfileProfilesPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ProfileCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileCreateRequest` | `profileCreateRequestSchema` | `src/models/profile-create-request.ts` |
| `ProfilesResponseWithId` | `profilesResponseWithIdSchema` | `src/models/profiles-response-with-id.ts` |
| `Profiles402ErrorCreateProfileProfilesPost` | `profiles402ErrorCreateProfileProfilesPostSchema` | `src/models/profiles402-error-create-profile-profiles-post.ts` |
| `ValidationError` | `validationErrorSchema` | `src/models/validation-error.ts` |

### deleteBrowserProfileProfilesProfileIdDelete

- **Signature**: `deleteBrowserProfileProfilesProfileIdDelete(request: Profiles.DeleteBrowserProfileProfilesProfileIdDeleteRequest, options?: RequestOptions): ApiPromise<undefined, Profiles.DeleteBrowserProfileProfilesProfileIdDeleteError>`
- **Wire**: `DELETE /profiles/{profile_id}`
- **Auth**: `apiKeyHeader`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `BrowserUseError` with `kind: "api"`, an instance of `Profiles.DeleteBrowserProfileProfilesProfileIdDeleteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.DeleteBrowserProfileProfilesProfileIdDeleteRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### getProfileProfilesProfileIdGet

- **Signature**: `getProfileProfilesProfileIdGet(request: Profiles.GetProfileProfilesProfileIdGetRequest, options?: RequestOptions): ApiPromise<ProfilesResponseWithId, Profiles.GetProfileProfilesProfileIdGetError>`
- **Wire**: `GET /profiles/{profile_id}`
- **Auth**: `apiKeyHeader`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProfilesResponseWithId`
- **Error**: `BrowserUseError` with `kind: "api"`, an instance of `Profiles.GetProfileProfilesProfileIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"profiles404ErrorModel"` [404] `Profiles404ErrorModel` · `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.GetProfileProfilesProfileIdGetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfilesResponseWithId` | `profilesResponseWithIdSchema` | `src/models/profiles-response-with-id.ts` |
| `Profiles404ErrorModel` | `profiles404ErrorModelSchema` | `src/models/profiles404-error-model.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### listProfilesProfilesGet

- **Signature**: `listProfilesProfilesGet(request?: Profiles.ListProfilesProfilesGetRequest, options?: RequestOptions): ApiPromise<ProfilesResponse, Profiles.ListProfilesProfilesGetError>`
- **Wire**: `GET /profiles`
- **Auth**: `apiKeyHeader`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProfilesResponse`
- **Error**: `BrowserUseError` with `kind: "api"`, an instance of `Profiles.ListProfilesProfilesGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.ListProfilesProfilesGetRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `pageSize` | `query` | `number` | no | `10` |
| `pageNumber` | `query` | `number` | no | `1` |
| `query` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfilesResponse` | `profilesResponseSchema` | `src/models/profiles-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### updateProfileProfilesProfileIdPatch

- **Signature**: `updateProfileProfilesProfileIdPatch(request: Profiles.UpdateProfileProfilesProfileIdPatchRequest, options?: RequestOptions): ApiPromise<ProfilesResponseWithId, Profiles.UpdateProfileProfilesProfileIdPatchError>`
- **Wire**: `PATCH /profiles/{profile_id}`
- **Auth**: `apiKeyHeader`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ProfilesResponseWithId`
- **Error**: `BrowserUseError` with `kind: "api"`, an instance of `Profiles.UpdateProfileProfilesProfileIdPatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"profiles404ErrorModel"` [404] `Profiles404ErrorModel` · `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.UpdateProfileProfilesProfileIdPatchRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `profileId` | `path` | `profile_id` | `string` | yes |
| `body` | `body` | — | `ProfileUpdateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileUpdateRequest` | `profileUpdateRequestSchema` | `src/models/profile-update-request.ts` |
| `ProfilesResponseWithId` | `profilesResponseWithIdSchema` | `src/models/profiles-response-with-id.ts` |
| `Profiles404ErrorModel` | `profiles404ErrorModelSchema` | `src/models/profiles404-error-model.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

