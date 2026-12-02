import type { ToolCallDetail } from "@getpaseo/protocol/agent-types";
import { z } from "zod";

/**
 * A Claude-style tool step: one short muted verb plus its target, exactly the shape
 * Claude Desktop uses instead of an expandable terminal block per call.
 */
export const stepSchema = z.object({
  verb: z.enum(["Read", "Wrote", "Edited", "Ran", "Searched", "Fetched", "Planned", "Used"]),
  target: z.string(),
  status: z.enum(["running", "completed", "failed", "canceled"]),
  /** Added and removed line counts, for edit rows. */
  added: z.number().optional(),
  removed: z.number().optional(),
  /** One-line note shown after the target, e.g. an exit code. */
  note: z.string().optional(),
});

export type Step = z.output<typeof stepSchema>;

/** Strip a long filesystem prefix so the row stays readable. */
function shortPath(filePath: string): string {
  const parts = filePath.split(/[\\/]/).filter(Boolean);
  return parts.length <= 2 ? filePath : `…/${parts.slice(-2).join("/")}`;
}

function countDiffLines(diff: string | undefined): { added?: number; removed?: number } {
  if (!diff) return {};
  let added = 0;
  let removed = 0;
  for (const line of diff.split("\n")) {
    if (line.startsWith("+") && !line.startsWith("+++")) added++;
    else if (line.startsWith("-") && !line.startsWith("---")) removed++;
  }
  return { added, removed };
}

/**
 * Map one Paseo tool call to a single Claude-style step.
 * Returns undefined for detail shapes that have no meaningful one-line form.
 */
export function toStep(detail: ToolCallDetail, status: Step["status"]): Step | undefined {
  switch (detail.type) {
    case "read":
      return { verb: "Read", target: shortPath(detail.filePath), status };

    case "write":
      return { verb: "Wrote", target: shortPath(detail.filePath), status };

    case "edit": {
      const counts = countDiffLines(detail.unifiedDiff);
      return {
        verb: "Edited",
        target: shortPath(detail.filePath),
        status,
        ...counts,
      };
    }

    case "shell":
      return {
        verb: "Ran",
        target: detail.command,
        status,
        note: typeof detail.exitCode === "number" && detail.exitCode !== 0 ? `exit ${detail.exitCode}` : undefined,
      };

    case "search":
      return {
        verb: "Searched",
        target: detail.query,
        status,
        note:
          typeof detail.numMatches === "number"
            ? `${detail.numMatches} match${detail.numMatches === 1 ? "" : "es"}`
            : undefined,
      };

    case "fetch":
      return { verb: "Fetched", target: detail.url, status };

    case "plan":
      return { verb: "Planned", target: "a plan", status };

    case "sub_agent":
      return { verb: "Used", target: detail.description ?? detail.subAgentType ?? "a subagent", status };

    case "worktree_setup":
      return { verb: "Ran", target: `setup (${detail.commands.length} commands)`, status };

    case "plain_text":
      return { verb: "Used", target: detail.label ?? "a tool", status };

    // `unknown` is a raw input/output blob with no stable one-line summary; leave the
    // provider's own row in place rather than guessing at it.
    case "unknown":
      return undefined;

    default:
      return undefined;
  }
}

/** "Read 3 files, ran 2 commands" — Claude Desktop's quiet summary line. */
export function summarize(steps: Step[]): string {
  if (steps.length === 0) return "";
  const counts = new Map<Step["verb"], number>();
  for (const step of steps) counts.set(step.verb, (counts.get(step.verb) ?? 0) + 1);

  const label = (verb: Step["verb"], n: number): string => {
    const plural = n === 1 ? "" : "s";
    switch (verb) {
      case "Read":
        return `read ${n} file${plural}`;
      case "Wrote":
        return `wrote ${n} file${plural}`;
      case "Edited":
        return `edited ${n} file${plural}`;
      case "Ran":
        return `ran ${n} command${plural}`;
      case "Searched":
        return `searched ${n} time${plural}`;
      case "Fetched":
        return `fetched ${n} URL${plural}`;
      case "Planned":
        return "made a plan";
      case "Used":
        return `used ${n} tool${plural}`;
    }
  };

  return [...counts.entries()].map(([verb, n]) => label(verb, n)).join(", ");
}