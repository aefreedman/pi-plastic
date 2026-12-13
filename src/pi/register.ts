import { executeReviewWorkflowOutput, codeReviewReviewerAddOutputSchema, codeReviewReviewerRemoveOutputSchema, codeReviewReviewerListOutputSchema, codeReviewSetStatusOutputSchema, codeReviewRequestReviewOutputSchema, codeReviewSubscribeOutputSchema, codeReviewUnsubscribeOutputSchema, codeReviewSubscriptionOutputSchema } from "./review-workflow-output";
import { executeReviewCommentOutput, codeReviewCommentFindOutputSchema, codeReviewCommentAddOutputSchema, codeReviewCommentReplyOutputSchema, codeReviewCommentEditOutputSchema, codeReviewCommentDeleteOutputSchema, codeReviewCommentApplyOutputSchema, codeReviewCommentUnapplyOutputSchema } from "./review-comments-output";
import { executeObjectCommentOutput, branchEditCommentOutputSchema, labelEditCommentOutputSchema } from "./object-comments-output";
import { mergeListConflictMarkersOutputSchema, mergeMarkResolvedOutputSchema, executeMarkerLifecycleOutput } from "./marker-lifecycle-output";
import { changesetEditCommentOutputSchema, executeObjectWriteOutput, shelvesetCreateOutputSchema, shelvesetApplyOutputSchema, codeReviewCreateOutputSchema, codeReviewUpdateOutputSchema } from "./object-write-output";
import { executePatchOutput, patchOutputSchema } from "./patch-output";
import { executeCheckinOutput, checkinOutputSchema } from "./checkin-output";
import { executeSwitchOutput, switchOutputSchema } from "./switch-output";
import { executeUpdateOutput, updateOutputSchema } from "./update-output";
import { executeAddOutput, addOutputSchema } from "./add-output";
import { executeUndoOutput, undoOutputSchema } from "./undo-output";
import { executeRemovalOutput, removalOutputSchema } from "./removal-output";
import { executeWorkspaceMergeOutput, workspaceMergeOutputSchema } from "./workspace-merge-output";
import { executeCloseoutOutput, closeoutOutputSchema } from "./closeout-output";
import { executeBranchDeleteOutput, branchDeleteOutputSchema } from "./branch-delete-output";
import { executeObjectDeleteOutput, shelvesetDeleteOutputSchema, codeReviewDeleteOutputSchema } from "./object-delete-output";
import { executeBranchCreateOutput, branchCreateOutputSchema } from "./branch-create-output";
import { executeServerMergeOutput, serverMergeOutputSchema } from "./server-merge-output";
import { executeMergeRequestOutput, mergeRequestFindOutputSchema, mergeRequestOutputSchema } from "./merge-request-output";
import { executeDiffOutput, diffInputSchema, diffOutputSchema } from "./diff-output";
import { executeCodeReviewFindOutput, codeReviewFindOutputSchema } from "./code-review-find-output";
import { executeShelvesetListOutput, shelvesetListOutputSchema } from "./shelveset-list-output";
import { executeWorkspaceListOutput, workspaceListOutputSchema } from "./workspace-list-output";
import { executeBranchListOutput, branchListOutputSchema } from "./branch-list-output";
import { executeBranchOutput, currentBranchOutputSchema, branchExistsOutputSchema } from "./branch-output";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";
import { executeStatusOutput, statusOutputSchema } from "./status-output";
import { runWithAbortSignal } from "../execution/context";
import { renderPlasticCall, renderPlasticResult, renderPlasticSearchResult } from "../plastic-renderers";
import {
  getEffectivePlasticToolOwnership,
  getInitiallyInactivePlasticTools,
  getPlasticToolLoadingMode,
  getRestoredPlasticToolNames,
  getUnknownExactPlasticToolNames,
  isPlasticToolBrowseRequest,
  PLASTIC_TOOL_BROWSE_TEXT,
  PLASTIC_TOOL_SEARCH_NAME,
  searchPlasticTools,
} from "../plastic-tool-loading";
import { TOOL_CONFIG, normalizeArgs } from "./arguments";
import { buildParameters } from "./schemas";
import { getCoreTool, getRegisteredPlasticExportNames, toToolName } from "./tool-registry";

const objectCommentActions = {"branchEditComment": "branch-edit-comment", "labelEditComment": "label-edit-comment"} as const;

const reviewCommentActions = {"codeReviewCommentFind": "find", "codeReviewCommentAdd": "add", "codeReviewCommentReply": "reply", "codeReviewCommentEdit": "edit", "codeReviewCommentDelete": "delete", "codeReviewCommentApply": "apply", "codeReviewCommentUnapply": "unapply"} as const;

const reviewWorkflowActions = {"codeReviewReviewerAdd": "reviewer-add", "codeReviewReviewerRemove": "reviewer-remove", "codeReviewReviewerList": "reviewer-list", "codeReviewSetStatus": "set-status", "codeReviewRequestReview": "request-review", "codeReviewSubscribe": "subscribe", "codeReviewUnsubscribe": "unsubscribe", "codeReviewSubscription": "subscription"} as const;

export function registerPlasticTools(pi: ExtensionAPI, extensionSourcePath: string) {
  const exportNames = getRegisteredPlasticExportNames();
  const namespace = { name: "plastic", description: "Plastic SCM: inspect workspaces and diffs; use plastic_tool_search for more operations." };
  const initiallyInactive = getInitiallyInactivePlasticTools(getPlasticToolLoadingMode());
  const coreDescriptions = new Map<string, string>();
  for (const exportName of exportNames) {
    const coreTool = getCoreTool(exportName);
    coreDescriptions.set(toToolName(exportName), coreTool.description ?? toToolName(exportName));
  }

  for (const exportName of exportNames) {
    const coreTool = getCoreTool(exportName);
    const config = TOOL_CONFIG[exportName] ?? {};
    pi.registerTool({
      name: toToolName(exportName),
      namespace,
      defaultActive: !initiallyInactive.has(toToolName(exportName)),
      label: toToolName(exportName),
      description: coreTool.description ?? toToolName(exportName),
      parameters: exportName === "diff" ? diffInputSchema : buildParameters(coreTool.args),
      ...(exportName === "codeReviewCommentApply" ? {outputSchema:codeReviewCommentApplyOutputSchema} : exportName === "codeReviewCommentUnapply" ? {outputSchema:codeReviewCommentUnapplyOutputSchema} : exportName === "codeReviewSubscribe" ? {outputSchema:codeReviewSubscribeOutputSchema} : exportName === "codeReviewUnsubscribe" ? {outputSchema:codeReviewUnsubscribeOutputSchema} : exportName === "codeReviewSubscription" ? {outputSchema:codeReviewSubscriptionOutputSchema} : exportName === "codeReviewCommentFind" ? {outputSchema:codeReviewCommentFindOutputSchema} : exportName === "codeReviewCommentAdd" ? {outputSchema:codeReviewCommentAddOutputSchema} : exportName === "codeReviewCommentReply" ? {outputSchema:codeReviewCommentReplyOutputSchema} : exportName === "codeReviewCommentEdit" ? {outputSchema:codeReviewCommentEditOutputSchema} : exportName === "codeReviewCommentDelete" ? {outputSchema:codeReviewCommentDeleteOutputSchema} : exportName === "codeReviewReviewerAdd" ? {outputSchema:codeReviewReviewerAddOutputSchema} : exportName === "codeReviewReviewerRemove" ? {outputSchema:codeReviewReviewerRemoveOutputSchema} : exportName === "codeReviewReviewerList" ? {outputSchema:codeReviewReviewerListOutputSchema} : exportName === "codeReviewSetStatus" ? {outputSchema:codeReviewSetStatusOutputSchema} : exportName === "codeReviewRequestReview" ? {outputSchema:codeReviewRequestReviewOutputSchema} : exportName === "branchEditComment" ? {outputSchema:branchEditCommentOutputSchema} : exportName === "labelEditComment" ? {outputSchema:labelEditCommentOutputSchema} : exportName === "mergeListConflictMarkers" ? {outputSchema:mergeListConflictMarkersOutputSchema} : exportName === "mergeMarkResolved" ? {outputSchema:mergeMarkResolvedOutputSchema} : exportName === "changesetEditComment" ? {outputSchema:changesetEditCommentOutputSchema} : exportName === "shelvesetCreate" ? {outputSchema:shelvesetCreateOutputSchema} : exportName === "shelvesetApply" ? {outputSchema:shelvesetApplyOutputSchema} : exportName === "codeReviewCreate" ? {outputSchema:codeReviewCreateOutputSchema} : exportName === "codeReviewUpdate" ? {outputSchema:codeReviewUpdateOutputSchema} : exportName === "patch" ? {outputSchema:patchOutputSchema} : exportName === "status" ? { outputSchema: statusOutputSchema } : exportName === "currentBranch" ? { outputSchema: currentBranchOutputSchema } : exportName === "branchExists" ? { outputSchema: branchExistsOutputSchema } : exportName === "branchList" ? { outputSchema: branchListOutputSchema } : exportName === "workspaceList" ? { outputSchema: workspaceListOutputSchema } : exportName === "shelvesetList" ? { outputSchema: shelvesetListOutputSchema } : exportName === "codeReviewFind" ? { outputSchema: codeReviewFindOutputSchema } : exportName === "diff" ? { outputSchema: diffOutputSchema } : exportName === "mergeBranches" ? { outputSchema: serverMergeOutputSchema } : exportName === "checkin" ? { outputSchema: checkinOutputSchema } : exportName === "branchCreate" ? { outputSchema: branchCreateOutputSchema } : exportName === "switchBranch" ? { outputSchema: switchOutputSchema } : exportName === "update" ? { outputSchema: updateOutputSchema } : exportName === "add" ? { outputSchema: addOutputSchema } : exportName === "undo" ? { outputSchema: undoOutputSchema } : exportName === "resolveDeleteChangeConflict" ? { outputSchema: removalOutputSchema } : exportName === "merge" ? { outputSchema: workspaceMergeOutputSchema } : exportName === "mergeToBranch" ? { outputSchema: closeoutOutputSchema } : exportName === "branchDelete" ? { outputSchema: branchDeleteOutputSchema } : exportName === "shelvesetDelete" ? {outputSchema:shelvesetDeleteOutputSchema} : exportName === "codeReviewDelete" ? {outputSchema:codeReviewDeleteOutputSchema} : {}),
      ...(exportName === "mergeRequest" ? { outputSchema: mergeRequestOutputSchema } : exportName === "mergeRequestFind" ? { outputSchema: mergeRequestFindOutputSchema } : {}),
      prepareArguments: config.prepareArguments,
      renderCall(args, theme, context) {
        return renderPlasticCall(exportName, args ?? {}, theme, context);
      },
      renderResult(result, options, theme, context) {
        return renderPlasticResult(exportName, result, options, theme, context);
      },
      async execute(_toolCallId, params, signal, _onUpdate, ctx) {
        const normalizedParams = normalizeArgs(params);
        if (exportName !== "mergeBranches" && normalizedParams.workdir === undefined && ctx?.cwd) {
          normalizedParams.workdir = ctx.cwd;
        }
        if (exportName === "shelvesetCreate" || exportName === "shelvesetApply" || exportName === "codeReviewCreate" || exportName === "codeReviewUpdate") return runWithAbortSignal(signal, () => executeObjectWriteOutput(({shelvesetCreate:"shelveset-create",shelvesetApply:"shelveset-apply",codeReviewCreate:"code-review-create",codeReviewUpdate:"code-review-update"} as const)[exportName], normalizedParams));
        if (exportName in objectCommentActions) return runWithAbortSignal(signal, () => executeObjectCommentOutput(objectCommentActions[exportName as keyof typeof objectCommentActions], normalizedParams));
        if (exportName in reviewCommentActions) return runWithAbortSignal(signal, () => executeReviewCommentOutput(reviewCommentActions[exportName as keyof typeof reviewCommentActions], normalizedParams));
        if (exportName in reviewWorkflowActions) return runWithAbortSignal(signal, () => executeReviewWorkflowOutput(reviewWorkflowActions[exportName as keyof typeof reviewWorkflowActions], normalizedParams));
        if (exportName === "changesetEditComment") return runWithAbortSignal(signal, () => executeObjectWriteOutput("changeset-edit-comment", normalizedParams));
        if (exportName === "patch") return runWithAbortSignal(signal, () => executePatchOutput(normalizedParams));
        if (exportName === "checkin") return runWithAbortSignal(signal, () => executeCheckinOutput(normalizedParams));
        if (exportName === "switchBranch") return runWithAbortSignal(signal, () => executeSwitchOutput(normalizedParams));
        if (exportName === "update") return runWithAbortSignal(signal, () => executeUpdateOutput(normalizedParams));
        if (exportName === "add") return runWithAbortSignal(signal, () => executeAddOutput(normalizedParams));
        if (exportName === "undo") return runWithAbortSignal(signal, () => executeUndoOutput(normalizedParams));
        if (exportName === "resolveDeleteChangeConflict") return runWithAbortSignal(signal, () => executeRemovalOutput(normalizedParams));
        if (exportName === "mergeListConflictMarkers" || exportName === "mergeMarkResolved") return runWithAbortSignal(signal, () => executeMarkerLifecycleOutput(exportName === "mergeListConflictMarkers" ? "merge-list-conflict-markers" : "merge-mark-resolved", normalizedParams));
        if (exportName === "merge") return runWithAbortSignal(signal, () => executeWorkspaceMergeOutput("merge", normalizedParams));
        if (exportName === "mergeToBranch") return runWithAbortSignal(signal, () => executeCloseoutOutput(normalizedParams));
        if (exportName === "branchDelete") return runWithAbortSignal(signal, () => executeBranchDeleteOutput(normalizedParams));
        if (exportName === "shelvesetDelete" || exportName === "codeReviewDelete") return runWithAbortSignal(signal, () => executeObjectDeleteOutput(exportName === "shelvesetDelete" ? "shelveset-delete" : "code-review-delete", normalizedParams));
        if (exportName === "branchCreate") return runWithAbortSignal(signal, () => executeBranchCreateOutput(normalizedParams));
        if (exportName === "mergeBranches") return runWithAbortSignal(signal, () => executeServerMergeOutput(normalizedParams));
        if (exportName === "mergeRequest" || exportName === "mergeRequestFind") return runWithAbortSignal(signal, () => executeMergeRequestOutput(exportName, normalizedParams));
        if (exportName === "diff") return runWithAbortSignal(signal, () => executeDiffOutput(normalizedParams));
        if (exportName === "codeReviewFind") return runWithAbortSignal(signal, () => executeCodeReviewFindOutput(normalizedParams));
        if (exportName === "shelvesetList") return runWithAbortSignal(signal, () => executeShelvesetListOutput(normalizedParams));
        if (exportName === "workspaceList") return runWithAbortSignal(signal, () => executeWorkspaceListOutput(normalizedParams));
        if (exportName === "branchList") return runWithAbortSignal(signal, () => executeBranchListOutput(normalizedParams));
        if (exportName === "status") return runWithAbortSignal(signal, () => executeStatusOutput(normalizedParams));
        if (exportName === "currentBranch" || exportName === "branchExists") return runWithAbortSignal(signal, () => executeBranchOutput(exportName, normalizedParams));
        throw new Error(`Missing producer-owned Plastic adapter: ${exportName}`);
      },
    });
  }

  pi.registerTool({
    name: PLASTIC_TOOL_SEARCH_NAME,
    namespace,
    defaultActive: getPlasticToolLoadingMode() !== "all-active",
    label: "Plastic Tool Search",
    description: "Search and enable Plastic SCM / Unity Version Control tools for workspace status and sync, changes and checkins, text-only diffs and patches, branches and merges, shelvesets, code reviews, merge requests, and workspaces.",
    promptSnippet: "Use plastic_tool_search to find and enable Plastic SCM capabilities that are not active.",
    promptGuidelines: [
      "Use plastic_tool_search before a Plastic SCM action when an appropriate plastic_* tool is not active. Inspect exact mutation targets. Do not preflight routinely: use preflight for ambiguous or broad scope, moved/deleted path rewriting, compound operations, or an explicit preview request.",
      "For broad searches in a Plastic workspace, run rg from its root with --ignore-file for each applicable ignore.conf and cloaked.conf unless investigating excluded files.",
    ],
    parameters: Type.Object({
      query: Type.Optional(Type.String({ description: "Capability or workflow to search for." })),
      toolNames: Type.Optional(Type.Array(Type.String({ description: "Exact public Plastic tool name." }), { maxItems: 4, description: "Optional exact tool names to enable." })),
      limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 4, description: "Maximum matching tools to enable. Defaults to the single best keyword match; exact toolNames requests may enable up to four." })),
    }),
    renderCall(args, theme, context) {
      return renderPlasticCall("tool_search", args ?? {}, theme, context);
    },
    renderResult(result, options, theme, context) {
      return renderPlasticSearchResult(result, options, theme, context);
    },
    async execute(_toolCallId, params) {
      if (isPlasticToolBrowseRequest(params)) {
        return {
          content: [{ type: "text", text: PLASTIC_TOOL_BROWSE_TEXT }],
          details: { browse: true, matches: [], added: [], alreadyActive: [], guidance: [] },
        };
      }

      const ownership = getEffectivePlasticToolOwnership(pi.getAllTools(), extensionSourcePath);
      const unknownToolNames = getUnknownExactPlasticToolNames(params.toolNames);
      const active = pi.getActiveTools();
      // Never infer ownership without canonical sourceInfo. In that
      // compatibility mode we may describe known tools that are already active,
      // but cannot safely activate an inactive same-named definition.
      const matches = searchPlasticTools(params, coreDescriptions).filter((match) =>
        ownership.usesSourceInfo ? ownership.ownedToolNames.has(match.name) : active.includes(match.name),
      );
      const requestedExactToolNames = Array.isArray(params.toolNames)
        ? [...new Set(params.toolNames.filter((name): name is string => typeof name === "string" && name.trim().length > 0).map((name) => name.trim()))]
        : [];
      const unavailableToolNames = requestedExactToolNames.filter((name) => !matches.some((match) => match.name.toLowerCase() === name.toLowerCase()));
      if (matches.length === 0) {
        const unavailable = unavailableToolNames.length > 0
          ? ` Unknown or unavailable exact tool names: ${unavailableToolNames.join(", ")}.`
          : "";
        return {
          content: [{ type: "text", text: `No executable Plastic tools matched. Try a capability, workflow term, or exact public plastic_* tool name.${unavailable}` }],
          details: { matches: [], added: [], alreadyActive: [], guidance: [], unknownToolNames, unavailableToolNames },
        };
      }

      const matchNames = matches.map((match) => match.name);
      const added = matchNames.filter((name) => !active.includes(name));
      const alreadyActive = matchNames.filter((name) => active.includes(name));
      if (added.length > 0) pi.setActiveTools([...new Set([...active, ...added])]);

      const guidance = matches.flatMap((match) => match.guidance);
      const unknownText = unavailableToolNames.length > 0 ? `\nUnknown or unavailable exact tool names: ${unavailableToolNames.join(", ")}.` : "";
      const loadedText = added.length > 0 ? `Activated: ${added.join(", ")}.` : "All matching tools were already active.";
      return {
        content: [{
          type: "text",
          text: `${loadedText}\nMatches: ${matchNames.join(", ")}.\nGuidance: ${guidance.join(" ")}${unknownText}`,
        }],
        details: { matches: matchNames, added, alreadyActive, guidance, unknownToolNames, unavailableToolNames },
      };
    },
  });

  pi.on("session_start", async (event, ctx) => {
    // Pi restores native loadout deltas, including nested loader activations.
    // Reapplying fresh-session filtering here loses those tools on reload/resume.
    if (event.reason && (event.reason !== "startup" || ctx.sessionManager.getBranch().length > 0)) return;
    const ownership = getEffectivePlasticToolOwnership(pi.getAllTools(), extensionSourcePath);
    const active = pi.getActiveTools();
    const mode = getPlasticToolLoadingMode();
    // Fail safe when provenance is unavailable or the effective loader is a
    // foreign first-registration-wins collision. Preserve the active set
    // exactly; even adding the public loader name could activate foreign code.
    if (!ownership.usesSourceInfo) return;

    // The all-active eval mode keeps every currently exposed Plastic tool
    // active while omitting the dynamic loader from the provider surface.
    if (mode === "all-active") {
      pi.setActiveTools(active.filter((name) => name !== PLASTIC_TOOL_SEARCH_NAME));
      return;
    }

    const initiallyInactive = getInitiallyInactivePlasticTools(mode);
    const ownedInitiallyInactive = new Set([...initiallyInactive].filter((name) => ownership.ownedToolNames.has(name)));
    const restored = getRestoredPlasticToolNames(ctx.sessionManager.getBranch(), ownership.ownedToolNames);
    const preserved = active.filter((name) => !ownedInitiallyInactive.has(name));
    pi.setActiveTools([...new Set([...preserved, PLASTIC_TOOL_SEARCH_NAME, ...restored])]);
  });
}
