import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { contentdispositionSchema, type Contentdisposition } from "../contentdisposition.js";

export type ContentdispositionListWorkspaceFilesWorkspacesWorkspaceIdFilesGet = Contentdisposition;

export const contentdispositionListWorkspaceFilesWorkspacesWorkspaceIdFilesGetSchema: Schema<ContentdispositionListWorkspaceFilesWorkspacesWorkspaceIdFilesGet> =
  s.of<ContentdispositionListWorkspaceFilesWorkspacesWorkspaceIdFilesGet>(
    s.union([s.lazy(() => contentdispositionSchema)]),
  );
