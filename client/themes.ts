import type { PluginClientContext } from "@getpaseo/plugin/client";

// Anthropic's design palette: warm neutrals only, no pure grey, no pure black or white.
// Every neutral carries a yellow-brown undertone, which is what makes Claude feel like
// aged paper rather than a cold IDE.
const PALETTE = {
  parchment: "#f5f4ed",
  borderCream: "#f0eee6",
  nearBlack: "#141413",
  coral: "#d97757",
  charcoalWarm: "#4d4c48",
  warmSilver: "#b0aea5",
  ringWarm: "#d1cfc5",
} as const;

export default function contribute(client: PluginClientContext) {
  // Light: parchment canvas. Borders are near-invisible cream so containment is gentle.
  client.addTheme({
    id: "claude-light",
    name: "Claude Light",
    appearance: "light",
    colors: {
      background: PALETTE.parchment,
      foreground: PALETTE.charcoalWarm,
      raised: "#faf9f4",
      control: "#e8e6dc",
      border: PALETTE.borderCream,
      accent: PALETTE.coral,
      mutedForeground: "#6f6d66",
      ring: PALETTE.ringWarm,
      sidebar: "#eeece3",
      sidebarHover: "#e8e6dc",
      sidebarSelected: "#e3e0d4",
      surface3: "#eae8de",
      surface4: "#e2dfd2",
      foregroundExtraMuted: "#8f8d85",
    },
  });

  // Dark: warm near-black, not #000. Text is warm silver so contrast stays soft.
  client.addTheme({
    id: "claude-dark",
    name: "Claude Dark",
    appearance: "dark",
    colors: {
      background: PALETTE.nearBlack,
      foreground: "#e8e6dc",
      raised: "#1f1f1d",
      control: "#2a2a27",
      border: "#30302e",
      accent: PALETTE.coral,
      mutedForeground: PALETTE.warmSilver,
      ring: "#4a4a46",
      sidebar: "#0f0f0e",
      sidebarHover: "#1a1a18",
      sidebarSelected: "#242422",
      surface3: "#2a2a27",
      surface4: "#363633",
      foregroundExtraMuted: "#7f7d75",
    },
  });

  return () => {};
}