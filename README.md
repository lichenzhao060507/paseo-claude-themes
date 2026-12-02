# Claude Themes for Paseo

Claude-inspired light and dark themes for [Paseo](https://paseo.sh), built from Anthropic's design palette.

Most AI tooling is styled cold: pure grey, pure white, pure black. Claude's interface is the opposite. Every neutral in it carries a yellow-brown undertone, borders are barely-visible cream, and the whole product reads like aged paper rather than a control panel. These two themes follow that rule.

## Themes

| Theme | Appearance | Atmosphere |
| --- | --- | --- |
| **Claude Light** | Light | Parchment canvas, cream borders, coral accent |
| **Claude Dark** | Dark | Warm near-black (`#141413`), not pure black; warm silver text |

Switch between them under **Settings → Appearance → Theme**.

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

The rule these follow: **no pure grey, no pure black, no pure white, no gradients**. Every neutral is warm.

## Install

Requires Paseo **0.16.0 or later** on both the daemon and the app, because the themes use the optional `sidebar` and state-override colors.

1. Turn on **Enable plugins** under **Settings → Plugins** on the daemon you are installing into.
2. Install from this repository:

```bash
paseo plugin add git:lichenzhao060507/paseo-claude-themes
```

Or point the app's **Settings → Plugins → Plugin source** field at the same identifier.

3. Open **Settings → Appearance → Theme** and pick **Claude Light** or **Claude Dark**.

## What it changes

The themes cover the full surface set Paseo derives from a contributed palette: app, workspace, and terminal backgrounds, panels, menus, diffs, status colors, syntax highlighting, and the sidebar. Selecting a theme persists the choice; disabling or removing the plugin falls back to the default theme rather than leaving the app unpainted.

## Known limits

- **This is a color theme, not a UI port.** It changes colors. It does not restyle how tool calls, messages, or the composer are laid out. If the look you want is Claude Code's chat layout, pair this with a plugin such as [`devserra/chat-skins`](https://paseo.sh/plugins/devserra/chat-skins) or [`glyphloom/claude-look`](https://paseo.sh/plugins/glyphloom/claude-look).
- **Paseo's own layout stays.** The palette cannot make Paseo's information architecture look like Claude Desktop, because that is markup, not color.
- Only one contributed theme can be active at a time.

## Develop

```bash
npm install
npm run typecheck
paseo plugin install "$PWD"
paseo plugin reload claude-themes
```

Code outside `client/` and `shared/` does not belong in this plugin. A theme is data and needs no component file.

## Reference

- [Paseo plugin docs](https://paseo.sh/docs/plugins)
- [Contribute a theme](https://paseo.sh/docs/plugins/reference#contribute-a-theme)