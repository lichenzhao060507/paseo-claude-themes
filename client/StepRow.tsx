import type { PluginTimelineItemProps } from "@getpaseo/plugin/client";
import { useMemo } from "react";
import { Text, View } from "react-native";
import type { Step } from "../shared/steps";

const STATUS_GLYPH: Record<Step["status"], string> = {
  running: "·",
  completed: "✓",
  failed: "✕",
  canceled: "–",
};

/** `theme.colors` exposes only base tokens, so tertiary text is the muted color at lower opacity. */
function faint(color: string): string {
  return color.length === 7 ? `${color}80` : color;
}

export function StepRow({ item, theme, layout }: PluginTimelineItemProps<Step>) {
  const step = item.data;

  const styles = useMemo(() => {
    const dim = step.status === "completed";
    return {
      row: {
        flexDirection: "row" as const,
        alignItems: "center" as const,
        gap: layout.compact ? 6 : 8,
        paddingVertical: layout.compact ? 2 : 3,
      },
      glyph: {
        color:
          step.status === "failed"
            ? theme.colors.statusDanger
            : dim
              ? faint(theme.colors.foregroundMuted)
              : theme.colors.foregroundMuted,
        fontSize: layout.compact ? 11 : 12,
        width: layout.compact ? 10 : 12,
      },
      verb: {
        color: dim ? theme.colors.foregroundMuted : theme.colors.foreground,
        fontSize: layout.compact ? 13 : 14,
      },
      target: {
        color: dim ? faint(theme.colors.foregroundMuted) : theme.colors.foreground,
        fontSize: layout.compact ? 13 : 14,
        flexShrink: 1,
      },
      added: { color: theme.colors.statusSuccess, fontSize: layout.compact ? 11 : 12 },
      removed: { color: theme.colors.statusDanger, fontSize: layout.compact ? 11 : 12 },
      note: { color: faint(theme.colors.foregroundMuted), fontSize: layout.compact ? 11 : 12 },
    };
  }, [theme, layout.compact, step.status]);

  return (
    <View style={styles.row}>
      <Text style={styles.glyph} accessibilityLabel={step.status}>
        {STATUS_GLYPH[step.status]}
      </Text>
      <Text style={styles.verb}>{step.verb}</Text>
      <Text style={styles.target} numberOfLines={1} ellipsizeMode="middle">
        {step.target}
      </Text>
      {typeof step.added === "number" && typeof step.removed === "number" ? (
        <Text style={styles.note}>
          <Text style={styles.added}>+{step.added}</Text> {" "}
          <Text style={styles.removed}>−{step.removed}</Text>
        </Text>
      ) : null}
      {step.note ? <Text style={styles.note}>{step.note}</Text> : null}
    </View>
  );
}