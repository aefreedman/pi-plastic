# Pi integrations

[Documentation index](README.md) · [Setup](2026-10-06-setup.md) · [Receipt semantics](2026-10-06-safety-and-receipts.md)

These integrations improve presentation and discovery. They don't change the underlying mutation result into a stronger guarantee.

## Tool displays

Compact action headers appear inside Pi's standard tool boxes. They show workspace and the relevant branch/file/revision pair/query; command previews are labelled.

Collapsed results expose structured counts, comparison availability, patch artifacts, merge outcomes, blocked checkins, omitted results and unresolved effects. Plain CLI output stays neutral rather than implying verified mutation.

Expand with the configured Pi tool-expansion shortcut for request/workspace context, colored diff hunks and returned evidence. Rendering preserves JSON identifiers and numeric text, masks common credential assignments and removes terminal control sequences. It does not alter execution/model-facing output or scan arbitrary source for secrets.

In a checkout, `npm run preview:tools` provides offline examples. The preview uses plain colors and a test binding; live Pi supplies the theme, box and configured shortcut.

## Plastic branch footer

Inside a Plastic workspace, Pi adds a themed `Plastic <branch>` footer status. It finds the nearest `.plastic/plastic.workspace` and reads smartbranch/br selector forms as the credential-free source. A bounded `cm status` is used only when the selector lacks a valid branch.

Selector changes and successful same-workspace Plastic tools refresh the status; sibling workspaces are ignored.

| State | Display |
|---|---|
| Observed branch | Plastic branch status |
| Plastic marker but no selector/CM branch | Plastic branch unavailable |
| No Plastic workspace | No Plastic status |

The extension owns only the plastic-branch status key. It does not replace Pi's footer or suppress Git status; both can appear in nested workspaces.

## Workspace searches

For broad source searches, start at the selected Plastic workspace root, not a parent coordination directory. If both files exist, use `rg --ignore-file ignore.conf --ignore-file cloaked.conf -e PATTERN -- PATH`. Omit missing files. Ripgrep interprets these as Git-style patterns, not native Plastic rules. For unexpected misses, retry without those filters in a narrow scope. Verify tracking state with Plastic, not search results.

## Bash guards

The declared diff and merge guard extensions block GUI diff/differences and unsafe interactive merge commands. They apply only in Pi processes that actually load them, not arbitrary shells or children that resolve different project settings.

Use user-scope installation when children in arbitrary workspaces must inherit them. Restart processes after installation/source changes. Mutating Plastic tools still have operation-specific guards and [authorization/receipt requirements](2026-10-06-safety-and-receipts.md#mutation-authorization-and-preflight); presentation/guards are not a universal sandbox.
