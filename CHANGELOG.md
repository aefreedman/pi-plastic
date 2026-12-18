# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows semantic versioning for public package releases.

## Unreleased

## [0.13.1] - 2026-12-18

### Fixed

- Apply Bash diff and unsafe merge guards to raw `unity plastic` and `unity uvcs` commands, without treating `unity vcs` as native Plastic. Document Unity CLI 1.4 setup recovery and review scope.

## [0.13.0] - 2026-12-13

### Changed

- Removed the optional `pi-file-discovery` filter. Existing installations of that package no longer receive automatic Plastic ignore rules. The tool prompt and skill now explain how to apply them with `rg`.

## [0.12.4] - 2026-12-12

### Fixed

- Compare checked-out files against their verified loaded revision in file and workspace diffs, even when live `cm ls` reports placeholder revision IDs.

## [0.12.3] - 2026-12-11

### Changed

- Inspect pending changes with `plastic_diff` without a loader call in balanced mode. Use `api("plastic")` in Pi codemode to inspect available tools. Explicit tool selections still apply.
- Route “review pending changes” to text diff inspection rather than review mutations.

## [0.12.2] - 2026-11-30

### Fixed

- Keep add, undo, branch creation, delete/change conflict resolution, branch switch and auto-shelve, and server merge apply running after their log retention caps are reached. Incomplete logs still do not verify the operation’s effects or authorize follow-on mutations.

## [0.12.1] - 2026-11-30

### Fixed

- Keep `cm update` running and drain both streams after the log retention caps are reached. Report output truncation separately from native completion and unverified workspace state.

### Validation

- Refresh the development and host validation baseline to Pi 1.7.0.

## [0.12.0] - 2026-11-20

### Fixed
- Read Unity VCS 11.0.16.10694 review comments without rejecting whole-file, range, or custom locations. Preserve the native location and reported line separately.

### Added

- Discover Unity VCS merge requests and run native `cm mergerequest` subcommands through Pi (CM 11.0.16.10694+).
- Forward explicit whole-file and line-range code review comments to Unity VCS 11.0.16.10694+.

### Changed

- Shorten the `using-plastic` skill and public manual, and correct guidance on native merge and checkin behavior.
- Validate with Pi 1.6.0, including its read-only render output.

## [0.11.0] - 2026-11-15

### Breaking changes

- Workspace merge, checkin and compound closeout now use receipt schema v2: native completion, diagnostics and emitted changeset observations are separate. Unknown progress/identity formats do not turn native success into adapter failure.
- Delegate workspace and Xlink eligibility to Plastic instead of reconstructing ownership or enforcing file/link/status composition limits. Exact standalone paths/options are passed once, without automatic add, inferred flags, path rewrites or fallback checkins.
- All workspace merge/checkin/closeout preflights are zero-command plans. Compound execution requires a clean initial workspace/merge state, skips unnecessary switches and stops after native failure without replay.

### Fixed

- Retain root and linked identities from current-client comma-separated checkin emissions. Native branch, changeset, label and shelveset merge operands are forwarded unchanged.
- Drain verbose mutation output through real terminal completion while retaining bounded diagnostics and incremental identity observations; presentation overflow no longer kills a valid command.

### Added

- Live regression coverage for native selectors, scoped checkin beside unrelated/private work, conflict refusal, pinned merges and Xlink merges/closeout with more than 32 changed linked files/tree entries.
- SDK-host regression coverage for schema v2 receipts, zero-command previews, exact single mutation attempts and completion independent of diagnostic presentation.

## [0.10.0] - 2026-11-10

### Changed

- Updated validation for Pi 1.5.2.

- Target Plastic CLI 11.0.16.10616 and use native git-diff patch generation without external diff backends, patch executable settings, or startup backend warnings. Add explicit binary-content inclusion while preserving bounded artifacts and atomic no-overwrite publication.
- Read current review/comment XML, including exact reviewer membership, fixed-English statuses, activity dates, issue counts, and comment item metadata. Comment paths describe the latest checked-in repository item path, not necessarily its review path.

### Fixed

- Bound review-query transport retirement after timeout or cancellation, including unresponsive children and open inherited pipes, without admitting partial rows or retrying.

### Added

- Review description creation, replacement and explicit clearing; revision-anchored comments; explicit change-request apply/unapply; and current-user review email subscription tools.
- Regression coverage for repeated marker merges exiting nonzero without automatic replay or checkin, and partial review creation retaining an emitted identity when description creation fails.

## [0.9.4] - 2026-11-02

### Changed

- Updated for Pi 1.5.0.

### Fixed

- Show expand shortcuts using your configured keybindings, including when an action is unbound.
- Avoid displaying a branch from incomplete status output or a cancelled command.
- Preserve dynamically enabled tools when resuming a session or reloading extensions.

## [0.9.3] - 2026-10-28

### Fixed

- Admit the observed non-merge `CO+RP` file status for checkin/preflight with positive revision and corroborating full status, while retaining marker, conflict, merge-link and scope gates. Clarify that unsupported status admission is not evidence that workspace content needs repair.
- Keep consumer documentation focused on current contracts and usage; remove historical investigation and benchmark reports and correct catalog counts.

## [0.9.2] - 2026-10-26

### Fixed

- Replace native workspace merge/checkin whole-profile admission with shared pending facts and operation-specific semantic safety assessments. Equivalent Windows/forward/relative workdirs no longer reject valid merged state; ordinary/merged/private compositions remain observable with explicit scope blockers.
- Stop treating table size/age/column widths or section order as merge-readiness protocols while retaining identity, source-link, unknown-section, conflict, scope, capture and no-replay barriers. Independent pending observations no longer inherit the applying parser's 128-pair limit.
- Preserve exact child blockers in default closeout text and add bounded assessment diagnostics. Explicit checkin path selections now suppress `--all` instead of risking unrelated inclusion; disjoint private exclusions retain exact controlled scope.
- Retain positively observed changeset identities after malformed post-checkin reads, reject ambiguous status path cells, and keep bounded Unicode diagnostics well formed.

### Added

- Opt-in registered-tool sandbox regression matrix with independent content, target-history, ancestry and workspace-state checks. Covers equivalent workdirs, mixed merges, scoped/private selection, real conflict/reconciliation, no-op and 130-file integration; scope and uncertain Unicode-encoding probes verify no checkin or replay. Unknown XML inventories cannot establish a clean test workspace.

## [0.9.1] - 2026-10-24

### Fixed

- Remove unjustified Windows-only gates from checkin, branch creation, switch, workspace merge readiness, compound closeout and marker listing. Validate bounded CLI output on all hosts, accept POSIX paths and LF records, and preserve case-sensitive POSIX scope checks. Checkin/switch source-admission labels now describe output validation rather than a historical Windows client.
- Replace non-Windows rejection expectations with deterministic execution coverage for Windows/macOS/Linux discriminators and POSIX merge/checkin path safety; retain unknown-output, capture and conflict barriers. Live macOS/Linux client validation remains pending.

## [0.9.0] - 2026-10-23

### Added

- Native branch/label description replacement/clear; scoped review-comment find/add/reply/edit/delete; reviewer add/remove/list, caller own-status and explicit re-request tools. Closed bounded receipts, zero-command previews and no retry/editor/stdin fallback distinguish emitted identity from stored state and partial effects.
- Classify captured Windows CM ASCII conflict-marker listings as informational `pending`, distinct from unknown failures, while keeping exit-zero command completion strict and all pending checkin/merge/closeout gates blocked without replay. Invalid UTF-8 and lossy Unicode output remain unknown; listing paths never authorize mutation.
- Native CM 11.0.16.10512+ conflict markers in default auto workspace merges, with independent marker/pending/source-state gates before checkin or closeout. Replaced the unreleased separate marker strategy and removed duplicate forced-finalization API.
- `plastic_changesetEditComment` for exact replacement, empty-comment clearing, or explicit comment files, with strict selectors and producer-owned receipts.
- Typed read-only `plastic_mergeListConflictMarkers` and exact-file `plastic_mergeMarkResolved` intentional-marker bypass requiring explicit acknowledgement; compact marker evidence propagates through merge/checkin/closeout. Unknown marker or remaining conflict state blocks mutation without retries.

### Changed

- Validate against exact Pi 1.4.0 development dependencies, with manifest-derived installed-version assertions.
- Remove `plastic_finalizeMerge`; resolve and inspect native markers with independent conflict/readiness checks instead of forced finalization.
- Current CM baseline correction: review creation uses users/groups, update supports title and exact native status; legacy singular assignee is removed/rejected without fallback. Review-find assignee remains supported.

## [0.8.5] - 2026-10-21

### Fixed

- Correlate realistic repeated/mixed merged paths, added/deleted directories and KB/MB display through standalone checkin and compound closeout. Preserve unresolved controls, exact root identity, structural parent events and explicit disjoint private exclusions without retrying mutations.
- Admit captured reviewed result-file server ADD/RM profiles with exact target spelling, stable bounded input hashes and candidate/terminal distinction; retain sanitized unknown-operation classes and permit bounded CR/LF comments.
- Observe inferred local moves with fractional similarity and separate validated source/destination paths, without authorizing renames or widening mutation selection.
- Pair nested repeated merge basenames bijectively before exact workspace correlation, and inspect ordinary checkout state structurally rather than treating words in branch/file names as conflict markers.
- Explain patch backend/selector/output failures and loaded-base diff rejection stages without raw diagnostic leakage; retain bounded failure summaries in large JSON presentations and clarify the existing 4 MiB input limit.

## [0.8.4] - 2026-10-20

### Changed

- Validate against exact Pi 1.3.0 development dependencies; retain manifest-derived installed-version checks.

### Fixed

- Admit observed behind-head branch headers for switching and relative branch creation without treating branch head as loaded content.
- Support observed binary and CO/CP/RP XML status records while retaining whole-document completeness, original status codes and unavailable base-revision identity.
- Correlate observed automatic resolved replacement/text/mixed merges across applying records, machine pending and source-linked full status before checkin readiness. Revalidate independent closeout observations, keep unresolved text merges stopped before checkin, and never replay uncertain mutations.
- Admit native RP checkin item events from the captured successful root profile; unknown framing, multiple changesets and unproven Xlink identity remain unsupported.

## [0.8.3] - 2026-10-13

### Fixed

- Accept strictly validated server analysis `APPLY ADD/FSPROT` and `DIS_OP_WARN CHG` records, expose discard-warning counts without inferring content equality, and distinguish malformed evidence from unsupported operations. Applying-merge verification remains unchanged.

## [0.8.2] - 2026-10-13

- Add focused real-Pi codemode declaration coverage for existing Plastic input constraints, including explicit absence of schema patterns/defaults.

- Refresh exact Pi development dependencies to stable 1.2.0; derive validation expectations from package.json and retain strict installed-version checks.

## [0.8.1] - 2026-10-12

### Fixed

- Restored useful bounded direct status text and parseable JSON for standard, machine and XML sources, including exact admitted paths/moves, merge hints, uncertainty and presentation omissions. Native DTOs remain unchanged; opt-in raw diagnostics are separately bounded and cannot restore excluded machine identities.

## [0.8.0] - 2026-10-08

### Added

- Producer-owned structured output schemas for all 27 core tools, with explicit request snapshots, bounded observations, capture/read completeness, and uncertainty-aware mutation receipts. The on-demand capability loader remains schema-less.
- Agent-driven server conflict resolution through `plastic_mergeBranches`: read-only conflict analysis, validated per-file JSON resolutions, explicit source/destination fallback policy for unlisted conflicts, and conditional installed-client capability checks.
- Opt-in XML status with absolute Unicode paths and typed v2 results for supported text-file and directory records. XML capture and parsing reject malformed, unsupported, lossy, overflowing, or incomplete observations; base revisions remain unavailable.
- Structured branch reads/listing, workspace listing, shelveset listing, and code-review queries, including bounded identities, exact decimal IDs, query-scoped counts, and documented source prerequisites.
- Typed workspace merge and merge-to-branch closeout stage receipts, including narrow Windows copied-add admission, independently checked readiness, and actionable evidence gates for unsupported merge profiles.
- A task-oriented installed manual, concise README, tool/task navigation, progressive skill references, and deterministic documentation/link/packing checks.

### Changed

- **Breaking:** replace `plastic_diffFile`, `plastic_diffRevisions`, and `plastic_workspaceDiff` registrations with `plastic_diff` and explicit `file`, `revisions`, or `workspace` modes. The old tool names have no aliases or redirects. Pending review requires selected paths or explicit `allPending=true`; raw GUI diff remains blocked.
- Consolidated diffs use qualified, hash-verified loaded bases, bounded stable local snapshots, explicit binary/unavailable results, and truthful partial workspace outcomes.
- Mutation receipts distinguish command completion, emitted identity, observed state, partial effects, and unverified outcomes. Failed core operations reject so compound callers cannot proceed from success-looking presentation text; uncertainty never authorizes blind retries or rollback.
- Review-patch receipts expose selector/backend fidelity, bounded hash/byte/excerpt observations, atomic no-overwrite publication, and owned cleanup/retention without applying patches.
- Admit bounded multiline checkin and closeout comments while retaining strict validation of paths, selectors, identities, and other control characters.
- Align active development, deterministic host/rendering checks, and tool-loading evals with stable Pi 1.1.0; host framework packages remain peers.
- Modularize execution, domain, operations, presentation, and Pi adapters while preserving canonical-root loading and core export ownership.
- Keep tests, evals, and contributor tooling repository-only while packaging the consumer manual and required runtime resources.
- Remove the post-publish registry-visibility gate while retaining fail-closed version/commit reconciliation before publishing.

### Fixed

- Correct cross-platform deterministic tests to assert Windows-only source rejection on other platforms and use physical workspace fixture paths when the temporary root is a junction.
- Accept observed checked-out `CO` pending records with unavailable (`-1`) revisions, preserving selected paths so unrelated excluded checkouts do not block checkins.
- Resolve closeout parents through bounded installed-client leaf-name queries with emitted full-name/direct-parent validation; preserve repository/server qualifiers and stop on ambiguous or failed observations.
- Read the explicit loaded-branch status header independently of pending merge-link changeset references; reject malformed, ambiguous, lossy, or incomplete branch observations without guessing alternate identities.
- Stop compound merge/checkin continuation after failed switches, updates, readiness reads, or checkins, and retain observed created identities and earlier-effect uncertainty across later failures.
- Bound selected command collectors even when terminal or pipe closure never arrives, preserving escalation, listener cleanup, incomplete-capture facts, and no-retry behavior.
- Preserve split UTF-8 sequences across subprocess chunks; reject unsupported Windows pre-decoding path substitutions without adding an encoding fallback.
- Fail consolidated diffs closed on permission/I/O errors and unsupported workspace markers, and enforce aggregate UTF-8 response bounds without changing retained identities or completed counts.
- Preserve full cloud/server qualifiers and exact large decimal identities in server merge results; enforce one aggregate reference budget and retain contradictory-output uncertainty.
- Separate XML unsupported profiles, malformed contract data, and observation overflow without exposing source values.
- Isolate SDK rendering-test configuration before runtime imports and validate canonical package ownership in deterministic host tests.

## [0.7.6] - 2026-09-29

### Changed

- Refresh development tooling for the Node 22 floor; retain existing TypeScript module modes and ES2022 target.
- Align development and deterministic validation with Pi 0.99.1.
- Update current Pi requirements, eval baseline guidance, and pinned GitHub installation examples.

### Fixed

- Close eval guard gaps for registered writes and persistent local artifacts; preserve supported read-only/preflight calls.

## [0.7.5] - 2026-09-21

### Fixed

- Align the package-owned tool-loading eval baseline with Pi 0.87.0 so trusted release validation can run.

## [0.7.4] - 2026-09-21

### Changed

- Update Pi development dependencies and validation baseline to 0.87.0.

## [0.7.3] - 2026-09-20

### Changed

- Update the Pi development dependencies and dynamic tool-loading eval contract to the 0.86.1 baseline while retaining explicit schema registration and sandbox authorization gates.

## [0.7.2] - 2026-09-19

### Fixed

- Stop pending-diff Xlink ownership discovery before querying the workspace root, allowing parent-repository base resolution while preserving linked-repository qualification and refusal on unresolved descendant ownership.
- Accept both `rep` and `repository` selector spellings when resolving workspace repository identity for pending diffs and shared selector consumers.

## [0.7.1] - 2026-09-17

### Changed

- Remove co-author attribution instructions and examples from conventional commit guidance.
- Remove the automatic co-author footer from default merge check-in messages.

## [0.7.0] - 2026-09-16

### Fixed

- Infer tool arguments from the schemas in `src/tool-definition.ts`, retaining required fields, optional fields, arrays, and literal enums instead of implicit `any` parameters.
- Use TypeBox schema guards and array-based unions in the adapter, and narrow Bash tool events directly in both safety guards.
- Add a pinned strict typecheck before the test suite, covering production sources, extensions, and compile-only argument-inference regressions.

### Changed

- Present Plastic tools and capability search with compact action headers, operation targets, and structured result summaries in Pi's existing tool boxes.
- Keep previews, blocked checkins, cancelled switches, uncertain server effects, unavailable comparisons, and output omissions visible; retain full returned evidence and colored diff hunks on expansion.
- Use Pi's wrapping components and configured expansion hint instead of manual character truncation and a fixed shortcut. Preserve original JSON numeric text and mask common credential assignments in display output.
- Add an offline tool preview and behavioral renderer tests covering outcomes, exact evidence, redaction, keybindings, registration, and narrow terminals.

## [0.6.1] - 2026-09-14

### Fixed

- Clarify that `cm cat --file` writes to and can overwrite its destination, including when stdout is redirected. Route ordinary baseline reviews through typed diff tools, require new external temporary destinations for necessary manual exports, and distinguish changeset numbers from file revision IDs.

## [0.6.0] - 2026-09-14

### Added

- Add `plastic_mergeBranches` for one bounded, workspace-free server-side merge between explicitly same-repository/server qualified branches. The command-only preflight never contacts Plastic; completed results require one emitted root-mount target changeset and retain unverified merge-link/xlink effects and uncertain no-op/conflict effects.

### Changed

- Pin the test runner as local devDependency `tsx@4.23.5` and make all package test, live-test, and eval scripts use that local executable instead of an opportunistic `npx` download.
- Update README's pinned GitHub installation examples to `v0.6.0`.

### Fixed

- Make `plastic_mergeBranches` JSON formatting side-effect free, enforce exact bounded machine-readable record framing/schema, and bound both local capability and merge process lifetimes without retrying uncertain dispatches.
- Stop workspace merge closeout before target-side mutation when its required switch is canceled for pending changes; the blocked result now includes typed pending context and `checkedIn: false`.
- Preserve qualified parent-lookup repository/server scope while matching documented local branch-name fields, and report bounded `cm find` failures instead of silently treating them as a missing parent; root and missing branches now remain distinguishable.

## [0.5.8] - 2026-09-15

### Fixed

- Resolve pending-diff workspace containment and Xlink ownership by filesystem identity when a workspace is accessed through a real filesystem alias, while retaining the caller's lexical path for Plastic commands and displayed paths. Missing deleted or moved ownership ancestors still fail closed.
- Retry only npm registry E404 availability checks for a bounded period after trusted publishing; a mismatched, malformed, or unauthorized release identity still fails immediately.

## [0.5.7] - 2026-09-14

### Fixed

- Bind automatic pending-file diff bases to the owning workspace or Xlink repository/server before materialization, preventing colliding revision IDs from another repository from producing plausible but unrelated diffs. Unresolved ownership is reported as unavailable.

## [0.5.6] - 2026-08-27

### Fixed

- Warn once per interactive Pi runtime when a configured `PI_PLASTIC_PATCH_EXECUTABLE` cannot launch or Windows lacks its required patch backend setting. Warnings redact configured paths; `plastic_patch` retains its existing tool-time validation.

## [0.5.5] - 2026-08-14

### Changed

- Made `plastic_status(machineReadable=true, format="json")` return compact parsed pending-item records, aggregate counts, and bounded-item metadata, with package-owned field separation and revision IDs. It returns at most 100 items by default (configurable up to 500); raw, unbounded Plastic output is omitted by default and available with `includeRaw=true` only for diagnostics.

## [0.5.4] - 2026-08-13

### Fixed

- Recognize both `smartbranch` and `br` branch forms in Plastic workspace selectors, including quoted values produced by different checkout workflows.
- Use a valid local selector as the footer's authoritative branch source instead of launching an unnecessary `cm status` process; malformed or missing branch selectors retain the bounded CLI fallback.

## [0.5.3] - 2026-08-09

### Changed

- Clarified executable routing: macOS bare `diff` is PATH-dependent and may be GNU Diffutils or Apple BSD `diff`; text-diff selection does not auto-select `gdiff`. Plastic 11 macOS validation confirmed that Apple BSD `/usr/bin/diff` supports text diffs but rejects `cm patch`'s `--binary` argument, so `plastic_patch` now identifies that contract failure and directs callers to the separate GNU Diffutils-compatible patch executable policy.

### Fixed

- Made historical and workspace text diffs Unicode-safe for the configured Windows backend: package-owned ASCII materializations are the only operands passed to `diff`, while returned unified headers retain stable logical Unicode labels.
- Report an added empty pending file as `added-empty` with explicit text/JSON/workspace semantics instead of generic unchanged.
- Clean package-owned `cm cat --file` outputs after retrieval failures, including failure-created zero-byte files; public guidance now treats `cm cat --raw` as unsupported and names typed retrieval or `cm cat --file` as the byte-preserving fallback.
- Documented patch moved-item encoding as backend-determined (move-aware or delete/add) rather than claiming unverified runtime behavior.
- Hardened `plastic_patch` on Windows: it now uses the dedicated `PI_PLASTIC_PATCH_EXECUTABLE` policy (or an explicit `toolPath`) instead of silently reusing the incompatible GnuWin32 text-diff backend, qualifies unqualified branch selectors against the exact current workspace repository, and rejects ambiguous selectors before `cm patch`.
- Made requested patch output transactional: existing paths are rejected before generation; package-owned sibling staging is validated and atomically published only on success, with failed and zero-byte staging artifacts removed.
- Reject branch-switch and merge-closeout success when the workspace is not actually on the requested target branch, including checks after target update, before merge checkin, and after checkin.
- Clarify that Plastic merge checkins belong to the branch loaded in the workspace and cannot be integrated by switching branches afterward like a Git fast-forward.

## [0.5.2] - 2026-08-05

### Fixed

- Hardened the Bash GUI-diff guard for Plastic's `differences` alias, quoted subcommands, common CMD and PowerShell wrappers, `call`/`start`, `Start-Process`, CMD caret escaping, and direct `!`/`!!` shell commands; the internal process guard now rejects the alias too.
- Added runtime-handler coverage and documented that user-scope installation is required to protect delegated Pi processes whose working directory does not load the originating project's package settings.

## [0.5.1] - 2026-08-05

### Changed

- Clarified that preflight is situational rather than routine and that status, focused tests, and direct reads should precede intentional diff output.
- Reduced agent-facing diff defaults, added caller-controlled body bounds and complete JSON response bounds, required selected paths or explicit `allPending=true` for workspace diffs (including direct-call guards), and limited generic diff discovery to one focused tool.

## [0.5.0] - 2026-08-05

### Added

- Added dynamically loadable `plastic_workspaceDiff` for bounded pending review: one machine-readable status pass, per-file text/binary/unavailable outcomes, selected-path and private-file policy, and intentional file/output limits.

### Changed

- Kept GNU/POSIX `diff` as the only text-diff backend, improved `PI_PLASTIC_DIFF_EXECUTABLE`/bare-PATH diagnostics (including Windows-like missing-diff guidance), and removed unused Git diff fallback code.
- Made workspace `plastic_diffFile` use machine-readable pending status for private/new, added, changed, moved, and deleted comparisons; status revision IDs materialize safe bases and `--nodata` base failures now explain recovery.
- Updated diff routing guidance: changed listing uses `plastic_status`, one file uses `plastic_diffFile`, pending review uses `plastic_workspaceDiff`, and explicit historical pairs use `plastic_diffRevisions`.

- Replaced the optional `@aefree/pi-repo-search` integration with `@aefree/pi-file-discovery`. Plastic ignore/cloak data is now an advisory file-discovery filter: only roots with readable ignore/cloak files emit `filterDecision: "applied"` records with a nearest-workspace `filterBoundary`; no-op roots are omitted and unavailable or malformed filter data degrades to generic discovery as routine execution hygiene.
- Register the optional Plastic filter through the package-qualified global capability-registry rendezvous instead of importing `pi-file-discovery` from Plastic's separate module root. Registration remains session-scoped, transactional, and safe against stale shutdown tokens.
- Excluded development-only tests and behavioral evals from published npm artifacts.
- Publish verified GitHub releases to npm through resumable OIDC trusted-publishing automation, and canonicalized the package repository URL for GitHub identity matching.

## [0.4.0] - 2026-08-01

### Added

- Added bounded portable `plastic_diffFile`/`plastic_diffRevisions` output metadata, explicit binary results, temporary historical-content cleanup, Unity-YAML-as-text coverage, revision validation, and Windows GNU `diff` regression coverage.

- Added session-scoped generic repository-search policy. The policy safely discovers bounded `ignore.conf`/`cloaked.conf` chains.
- Added actual package-root/version owner discovery at the extension boundary and packed-copy owner-conflict coverage.
- Added direct mutation execution coverage proving one exact `cm` process attempt with no approval context and no implicit retry.

- Added a composable `plastic-branch` footer status with nearest-workspace discovery, selector fallback, bounded `cm` confirmation, and debounced same-workspace refresh.
- Added credential-free workspace, selector/status parser, footer composition, and lifecycle cleanup coverage using sanitized fixtures.
- Added an opt-in, local-only branch-creation test for contributor-authenticated disposable Plastic repositories.

### Changed

- Made `@aefree/pi-repo-search` an optional peer: Plastic ignore/cloak policy registration is enabled when the package is installed, while core Plastic tools and skills load normally without it.

- Made `plastic_diffFile(path=...)` default to the workspace Plastic base, route changed-file questions to `plastic_status`, and document supported advanced revision forms without agent-authored `cm cat` temporary-file recipes.

- Updated the Pi development baseline to 0.83.0.

- Removed the `vcs.plastic` workflow provider, its marker/readiness/preflight/guidance integration, and the unused optional `@aefree/pi-workflow` dependency. Repository-search policy remains independently registered and Plastic tools retain operation-specific validation.
- Stopped registering or dynamically advertising `plastic_workspaceCreate` until workspace creation has a paired, safe cleanup capability.
- Plastic repository policy outputs now declare the canonical marker-owned `policyOwnedRoot` boundary used by repo-search physical ignore-file containment.
- Canonical contract packages are normal semver dependencies rather than bundled local links, preventing sibling/`node_modules` path leakage in packed tarballs.
- Shared Plastic status branch parsing with `plastic_currentBranch` while preserving its `cm`-authoritative source policy.
- Made `plastic_branchCreate` support an explicit parent branch independent of the loaded workspace branch, default relative names to the current branch when omitted, and reject accidental top-level branches unless `allowRootBranch=true` is explicitly supplied.
- Removed package-owned token and UI-confirmation approval from Plastic mutations. Direct calls now proceed through the existing command, workspace-readiness, exact-target, path-containment, and process-safety checks to one `cm` process attempt without implicit retry.

## [0.3.0] - 2026-07-25

### Added

- Added `plastic_tool_search`, a bounded package-owned dynamic loader with explicit Plastic aliases, tags, and selected-tool safety guidance.
- Added balanced, loader-only, and all-active initial tool-loading modes through `PI_PLASTIC_TOOL_LOADING_MODE`, plus active-branch restoration of valid historical loader additions.
- Added harness coverage for dynamic tool composition, search, additive activation, restoration, and deferred prompt-metadata behavior.
- Added a package-local dynamic tool-loading behavioral eval with fresh Pi JSON subprocesses, bounded configured cases, implicit discovery coverage, exact smallest-sufficient activation checks, preflight-only mutation guarding, sandbox attestations, provider-schema capture hygiene, and ignored sanitized result summaries.
- Added an opt-in, read-only live smoke test for dedicated Plastic sandbox workspaces.
- Added a compatibility audit that prevents JSON-schema constrained sampling from being enabled on schemas that OpenAI strict tools would reject.
- Added cross-platform Windows, macOS, and Linux validation plus a manually dispatched, tag-verified GitHub Release workflow.
- Added Dependabot configuration, contribution and security policies, and repository-wide text/ignore conventions.

### Changed

- Declared Pi 0.82 and TypeBox development dependencies so the expanded test suite installs reproducibly while keeping runtime peers optional.
- Declared the supported Node.js engine, expanded package metadata, added an explicit tarball allowlist and reproducible development lockfile, and documented pinned HTTPS and SSH installs.

### Fixed

- Allow eval validation on compatible Pi 0.82 patch releases instead of rejecting every version except 0.82.0.
- Resolve relative Pi extension provenance paths against their canonical extension base directory so standard relative `--extension` loading retains dynamic activation.
- Fail safe when canonical Pi `sourceInfo` provenance or effective loader ownership is unavailable: preserve the active set exactly and never activate or defer an unproven `plastic_*` name.
- Fixed full-path branch existence checks by querying Plastic's leaf-name field and validating the returned full branch path.

## [0.2.4] - 2026-07-24

### Changed

- Marked Pi-bundled core dependencies as optional peers so Pi git installs do not create redundant per-package `node_modules` directories.

## [0.2.3] - 2026-07-10

### Changed

- Migrated Pi extension imports and peer dependencies to the `@earendil-works` package scope, and removed the unused `pi-ai` peer dependency.

### Fixed

- Normalize Windows-style absolute and relative checkin paths with Windows path semantics even when validation runs on another operating system.

## [0.2.2] - 2026-07-09

### Fixed

- Preserve case distinctions on case-sensitive Darwin/APFS volumes while still matching paths case-insensitively on detected case-insensitive volumes and Windows, without inferring a mounted volume's policy from its parent filesystem.
- Make spawned Plastic command cancellation escalate based on terminal process settlement, with prompt listener and timer cleanup.
- Report actionable diagnostics when the Plastic or Git executable cannot be launched.

### Added

- Support `PI_PLASTIC_CM_EXECUTABLE` and `PI_PLASTIC_GIT_EXECUTABLE` executable-path overrides.
- Add macOS CI coverage for tests and package validation.

## [0.2.1] - 2026-06-27

### Changed

- Changed `plastic_mergeToBranch` so an omitted target resolves to the source branch's Plastic parent branch instead of assuming `/dev`.

## [0.2.0] - 2026-06-27

### Added

- Added `plastic_mergeToBranch`, a safe closeout helper that switches to a target branch, optionally updates, merges a source branch non-interactively, verifies merge state, and checks in the merge result.
- Documented the closeout merge helper in the README and `using-plastic` skill.

## [0.1.0] - 2026-04-27

### Added

- Initial Plastic SCM / Unity Version Control package with status, branch, merge, checkin, shelveset, patch, diff-safe, and code-review tools.
