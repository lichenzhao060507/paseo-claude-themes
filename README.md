# Claude Themes for Paseo

Claude-inspired styling for [Paseo](https://paseo.sh): two warm color themes plus a Claude-style rewritten tool-call row.

Most AI tooling is styled cold: pure grey, pure white, pure black. Claude's interface is the opposite. Every neutral in it carries a yellow-brown undertone, borders are barely-visible cream, and the whole product reads like aged paper rather than a control panel. This plugin follows that rule for color, and copies Claude Desktop's habit of collapsing a run of tool calls into one quiet line.

## What it does

### 1. Themes

| Theme | Appearance | Atmosphere |
| --- | --- | --- |
| **Claude Light** | Light | Parchment canvas, cream borders, coral accent |
| **Claude Dark** | Dark | Warm near-black (`#141413`), not pure black; warm silver text |

### 2. Claude-style tool steps

Paseo normally renders each tool call as an expandable block. This plugin rewrites them into a single muted row, the way Claude Desktop does:

```
✓ Read   …/src/app.ts
✓ Edited …/src/app.ts            +12 −3
✓ Ran    npm test                exit 1
✓ Searched  handleAuth           3 matches
```

Each row is one verb, one target, and an optional note. Paths are shortened to their last two segments. Diffs carry added and removed line counts. Failed commands carry their exit code.

The rewrite is a **timeline transformer**, so it applies while streaming and to history, and it works on desktop, web, iOS, and Android. Detail shapes with no honest one-line form (a provider's raw `unknown` blob) are left as the native row rather than guessed at.

## Install

Requires Paseo **0.16.0 or later** on both the daemon and the app.

1. Turn on **Enable plugins** under **Settings → Plugins** on the daemon you are installing into.
2. Install from this repository:

```bash
paseo plugin add git:lichenzhao060507/paseo-claude-themes
```

Or paste the same identifier into the app's **Settings → Plugins → Plugin source** field.

3. Pick **Claude Light** or **Claude Dark** under **Settings → Appearance → Theme**.

## Colors

The palette comes from Anthropic's published design tokens:

| Role | Value |
| --- | --- |
| Parchment (light canvas) | `#f5f4ed` |
| Border cream | `#f0eee6` |
| Near black (dark canvas) | `#141413` |
| Coral (accent) | `#d97757` |
| Charcoal warm (light text) | `#4d4c48` |
| Warm silver (dark text) | `#b0aea5` |
| Ring warm | `#d1cfc5` |

The rule these follow: **no pure grey, no pure black, no pure white, no gradients**.

## Known limits

- **Themes paint colors; tool steps change one row.** The rest of Paseo's layout — sidebar composition, message bubbles, the composer — is not replaced. A plugin can only replace an agent timeline entry; the chat surface as a whole is not a plugin extension point.
- Step rows work on every client, but any fixed sizing follows `layout.compact` rather than pixel-matching Claude Desktop.
- Only one contributed theme can be active at a time.
- The transformer is synchronous and runs on every timeline build, so it does file-path string work only.

## Structure

```
paseo-plugin.json          # manifest, requires paseo >=0.16.0
index.client.ts            # registers themes, the transformer, and the renderer
client/themes.ts           # Claude Light and Claude Dark palettes
client/steps.ts            # tool_call -> step transformer
client/StepRow.tsx         # the rendered row
shared/steps.ts            # zod schema, detail mapping, summary text
```

## Develop

```bash
npm install
npm run typecheck
paseo plugin install "$PWD"
paseo plugin reload claude-themes
```

`shared/` compiles into both runtimes, so it may only import its own code and zod — never React, React Native, or Node APIs.

## Reference

- [Paseo plugin docs](https://paseo.sh/docs/plugins)
- [Contribute a theme](https://paseo.sh/docs/plugins/reference#contribute-a-theme)
- [Timeline renderers](https://paseo.sh/docs/plugins/reference)
- [Possible agent color themes](https://github.com/livlign/ccthemes) — Claude Code custom theme JSON, a source of palettes worth porting next