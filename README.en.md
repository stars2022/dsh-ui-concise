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

## Compatibility and side-loading

The current side-loaded build targets:

- DeepSeek Harness `0.1.0-rc.5`
- Public upstream baseline commit `47f943859bef60e4160492346772ded9b24f765a`

The npm package is now a native Harness profile bundle: it declares both `dsh.bundle` and `dsh.client`. Its `cordis.patch.yml` disables the built-in `ui-conversation` row and mounts a side-loaded build of that same normal conversation view with concise projection enabled. It is not a second hand-written `conversation.view`; scrolling, paging, Assistant Markdown, message actions, and keyed Tool renderers remain the normal view implementation.

Installation never runs `git apply` and does not modify Harness source or session data. `cordis.patch.yml` is the native Harness profile mount manifest, not a source-code patch.

## Installation

Run these commands from the DeepSeek Harness checkout. `dsh plugin` adds the package to the `web` profile's `dsh.profile.bundles`; the browser client is loaded automatically on the next WebUI start. Until npmjs publishing is configured, install directly from the GitHub Release tarball:

```bash
dsh plugin --profile web add \
  https://github.com/stars2022/dsh-ui-concise/releases/download/v0.1.2/dsh-ui-concise-0.1.2.tgz
dsh web
```

After the repository is configured with `NPM_TOKEN` and published to npmjs, `dsh plugin --profile web add dsh-ui-concise@latest` is also available.

Remove the side-load and return to the built-in ordinary view with:

```bash
dsh plugin --profile web remove dsh-ui-concise
dsh web
```

## Verification

```bash
npm test
npm pack --dry-run
```

The checks validate the `dsh.bundle` and `dsh.client` declarations, profile mount manifest, browser bundle identity, and final tarball contents.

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
