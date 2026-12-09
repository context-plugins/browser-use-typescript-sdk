<!-- Generated file — do not edit; regenerated with the SDK. -->

# Browsers — operations

Accessor: `client.browsers` · Source: `src/resources/browsers.ts` · 5 operations · Request and error types: namespace `Browsers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `browser-use`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBrowserSessionBrowsersPost

- **Signature**: `createBrowserSessionBrowsersPost(request: Browsers.CreateBrowserSessionBrowsersPostRequest, options?: RequestOptions): ApiPromise<BrowsersResponseCreateBrowserSessionBrowsersPost, Browsers.CreateBrowserSessionBrowsersPostError>`
- **Wire**: `POST /browsers`
- **Auth**: `apiKeyHeader`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BrowsersResponseCreateBrowserSessionBrowsersPost`
- **Error**: `BrowserUseError` with `kind: "api"`, an instance of `Browsers.CreateBrowserSessionBrowsersPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"browsers402ErrorCreateBrowserSessionBrowsersPost"` [402] `Browsers402ErrorCreateBrowserSessionBrowsersPost` · `"browsers403ErrorCreateBrowserSessionBrowsersPost"` [403] `Browsers403ErrorCreateBrowserSessionBrowsersPost` · `"browsers404ErrorModel"` [404] `Browsers404ErrorModel` · `"validationError"` [422] `ValidationError` · `"browsers429ErrorCreateBrowserSessionBrowsersPost"` [429] `Browsers429ErrorCreateBrowserSessionBrowsersPost` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Browsers.CreateBrowserSessionBrowsersPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateBrowserSessionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateBrowserSessionRequest` | `createBrowserSessionRequestSchema` | `src/models/create-browser-session-request.ts` |
| `BrowsersResponseCreateBrowserSessionBrowsersPost` | `browsersResponseCreateBrowserSessionBrowsersPostSchema` | `src/models/browsers-response-create-browser-session-browsers-post.ts` |
| `Browsers402ErrorCreateBrowserSessionBrowsersPost` | `browsers402ErrorCreateBrowserSessionBrowsersPostSchema` | `src/models/browsers402-error-create-browser-session-browsers-post.ts` |
| `Browsers403ErrorCreateBrowserSessionBrowsersPost` | `browsers403ErrorCreateBrowserSessionBrowsersPostSchema` | `src/models/browsers403-error-create-browser-session-browsers-post.ts` |
| `Browsers404ErrorModel` | `browsers404ErrorModelSchema` | `src/models/browsers404-error-model.ts` |
| `ValidationError` | `validationErrorSchema` | `src/models/validation-error.ts` |
| `Browsers429ErrorCreateBrowserSessionBrowsersPost` | `browsers429ErrorCreateBrowserSessionBrowsersPostSchema` | `src/models/browsers429-error-create-browser-session-browsers-post.ts` |

### getBrowserSessionBrowsersSessionIdGet

- **Signature**: `getBrowserSessionBrowsersSessionIdGet(request: Browsers.GetBrowserSessionBrowsersSessionIdGetRequest, options?: RequestOptions): ApiPromise<BrowsersResponseWithId, Browsers.GetBrowserSessionBrowsersSessionIdGetError>`
- **Wire**: `GET /browsers/{session_id}`
- **Auth**: `apiKeyHeader`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BrowsersResponseWithId`
- **Error**: `BrowserUseError` with `kind: "api"`, an instance of `Browsers.GetBrowserSessionBrowsersSessionIdGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"browsers404ErrorModel"` [404] `Browsers404ErrorModel` · `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Browsers.GetBrowserSessionBrowsersSessionIdGetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sessionId` | `path` | `session_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrowsersResponseWithId` | `browsersResponseWithIdSchema` | `src/models/browsers-response-with-id.ts` |
| `Browsers404ErrorModel` | `browsers404ErrorModelSchema` | `src/models/browsers404-error-model.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### listBrowserSessionDownloadsBrowsersSessionIdDownloadsGet

- **Signature**: `listBrowserSessionDownloadsBrowsersSessionIdDownloadsGet(request: Browsers.ListBrowserSessionDownloadsBrowsersSessionIdDownloadsGetRequest, options?: RequestOptions): ApiPromise<BrowsersDownloadsResponse, Browsers.ListBrowserSessionDownloadsBrowsersSessionIdDownloadsGetError>`
- **Wire**: `GET /browsers/{session_id}/downloads`
- **Auth**: `apiKeyHeader`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BrowsersDownloadsResponse`
- **Error**: `BrowserUseError` with `kind: "api"`, an instance of `Browsers.ListBrowserSessionDownloadsBrowsersSessionIdDownloadsGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"browsersDownloads404ErrorListBrowserSessionDownloadsBrowsersSessionIdDownloadsGet"` [404] `BrowsersDownloads404ErrorListBrowserSessionDownloadsBrowsersSessionIdDownloadsGet` · `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Browsers.ListBrowserSessionDownloadsBrowsersSessionIdDownloadsGetRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `sessionId` | `path` | `session_id` | `string` | yes | — |
| `limit` | `query` | — | `number` | no | `50` |
| `cursor` | `query` | — | `string` | no | — |
| `includeUrls` | `query` | — | `boolean` | no | `false` |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrowsersDownloadsResponse` | `browsersDownloadsResponseSchema` | `src/models/browsers-downloads-response.ts` |
| `BrowsersDownloads404ErrorListBrowserSessionDownloadsBrowsersSessionIdDownloadsGet` | `browsersDownloads404ErrorListBrowserSessionDownloadsBrowsersSessionIdDownloadsGetSchema` | `src/models/browsers-downloads404-error-list-browser-session-downloads-browsers-session-id-downloads-get.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### listBrowserSessionsBrowsersGet

- **Signature**: `listBrowserSessionsBrowsersGet(request?: Browsers.ListBrowserSessionsBrowsersGetRequest, options?: RequestOptions): ApiPromise<BrowsersResponse, Browsers.ListBrowserSessionsBrowsersGetError>`
- **Wire**: `GET /browsers`
- **Auth**: `apiKeyHeader`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BrowsersResponse`
- **Error**: `BrowserUseError` with `kind: "api"`, an instance of `Browsers.ListBrowserSessionsBrowsersGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"httpValidationError"` [422] `HttpValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Browsers.ListBrowserSessionsBrowsersGetRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `metadata` | `query` | `string[]` | no | — |
| `pageSize` | `query` | `number` | no | `10` |
| `pageNumber` | `query` | `number` | no | `1` |
| `filterBy` | `query` | `BrowserSessionStatus` | no | — |
| `agentSessionId` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `BrowserSessionStatus` | `browserSessionStatusSchema` | `src/models/browser-session-status.ts` |
| `BrowsersResponse` | `browsersResponseSchema` | `src/models/browsers-response.ts` |
| `HttpValidationError` | `httpValidationErrorSchema` | `src/models/http-validation-error.ts` |

### updateBrowserSessionBrowsersSessionIdPatch

- **Signature**: `updateBrowserSessionBrowsersSessionIdPatch(request: Browsers.UpdateBrowserSessionBrowsersSessionIdPatchRequest, options?: RequestOptions): ApiPromise<BrowsersResponseWithId, Browsers.UpdateBrowserSessionBrowsersSessionIdPatchError>`
- **Wire**: `PATCH /browsers/{session_id}`
- **Auth**: `apiKeyHeader`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BrowsersResponseWithId`
- **Error**: `BrowserUseError` with `kind: "api"`, an instance of `Browsers.UpdateBrowserSessionBrowsersSessionIdPatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"browsers404ErrorModel"` [404] `Browsers404ErrorModel` · `"validationError"` [422] `ValidationError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Browsers.UpdateBrowserSessionBrowsersSessionIdPatchRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sessionId` | `path` | `session_id` | `string` | yes |
| `body` | `body` | — | `UpdateBrowserSessionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateBrowserSessionRequest` | `updateBrowserSessionRequestSchema` | `src/models/update-browser-session-request.ts` |
| `BrowsersResponseWithId` | `browsersResponseWithIdSchema` | `src/models/browsers-response-with-id.ts` |
| `Browsers404ErrorModel` | `browsers404ErrorModelSchema` | `src/models/browsers404-error-model.ts` |
| `ValidationError` | `validationErrorSchema` | `src/models/validation-error.ts` |

