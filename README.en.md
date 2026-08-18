# dsh-ui-concise

English | [中文](README.md)

A Codex/macOS-style concise conversation mode for the DeepSeek Harness WebUI.

It extends the existing `ui-conversation` view instead of reimplementing Markdown, message layout, or Tool cards. Assistant content continues through the original `AssistantMarkdown` / `message-chrome` path, and Tool details continue through keyed `conversation.chat.node` dispatch into `ui-tool`.

## Features

- One timer-only disclosure per Turn: a live `Processed for 12s` clock while running, collapsed by default after normal completion, and kept expanded after interruption, steering, max-token termination, or failure.
- The closing Assistant answer blocks always remain outside the outer disclosure. If the same closing Assistant Node contains reasoning, its reasoning blocks still belong to the process disclosure.
- Tool calls that are visibly adjacent under the current preferences merge into one second-level activity disclosure regardless of category. Hidden settled reasoning does not split a group, while visible reasoning or prose does. Expansion still exposes every original Tool row and detail view.
- Activity disclosures always start collapsed and remain manually expandable. While running, the title follows the final active action (for example, `Reading files`); after settlement it becomes the encounter-ordered, de-duplicated completion summary (for example, `Read files · Ran commands`). With reasoning hidden, an active reasoning tail joins the current activity and displays `Thinking`.
- General Settings includes Concise mode; Hide reasoning content appears only while Concise mode is enabled.
- With Hide reasoning content enabled, active reasoning renders only `Thinking`; the row disappears when answer content begins or reasoning settles.
- A Turn with no visible process content renders only a non-interactive duration label, never an empty disclosure.
- Complete Chinese and English UI copy and documentation.

## Compatibility

The current patch targets:

- DeepSeek Harness `0.1.0-rc.5`
- Public upstream baseline commit `47f943859bef60e4160492346772ded9b24f765a`

This repository ships a source-integration patch rather than a parallel `conversation.view`. That is what allows it to reuse the normal view's scrolling, paging, Assistant Markdown, message actions, and keyed Tool renderer. The current upstream package boundaries do not allow a third-party package to import those presentation implementations directly.

## Installation

### npm package

Run the npm tarball attached to the Release without installing it globally:

```bash
npm exec --package=https://github.com/stars2022/dsh-ui-concise/releases/download/v0.1.1/dsh-ui-concise-0.1.1.tgz -- dsh-ui-concise apply /path/to/deepseek-harness
```

When the package is available from npmjs, you can instead run:

```bash
npx dsh-ui-concise@latest apply /path/to/deepseek-harness
```

Preflight the patch without changing files:

```bash
npx dsh-ui-concise@latest verify /path/to/deepseek-harness
```

### Source checkout

Prepare a DeepSeek Harness checkout, then run:

```bash
./scripts/apply.sh /path/to/deepseek-harness
```

Or apply the patch manually:

```bash
git -C /path/to/deepseek-harness apply --3way /path/to/dsh-ui-concise/patches/dsh-ui-concise.patch
```

If upstream has moved, `git apply --3way` reports conflicts instead of silently overwriting newer code.

## Verification

```bash
./scripts/check.sh /path/to/deepseek-harness
```

The check script runs the ui-conversation typecheck and component suite, GUI tests, the package bundle, and the Web frontend build. A real Chromium settings scenario also covers defaults, conditional visibility, and persisted state.

## Release workflow

A version tag triggers GitHub Actions to verify the tag against `package.json`, test the npm package, run `npm pack`, generate a SHA-256 checksum, and attach both files to the GitHub Release. When the repository secret `NPM_TOKEN` is configured, the same workflow also publishes to npmjs with provenance.

## Design constraints

- Disclosures only hide and reveal the original content; they do not replace it with synthetic cards.
- The outer timer never contains Tool names; Tool categories belong only to the inner disclosure.
- Tool grouping never reorders calls across visible Assistant prose or visible reasoning. Tool category itself is not a boundary, and hidden content does not create an empty separator.
- Hiding reasoning never deletes or rewrites session data. Ordinary Think rows return in full when Concise mode is disabled.
- Preferences persist through the existing `ui-conversation` Host settings namespace.

## License

[MIT](LICENSE)
