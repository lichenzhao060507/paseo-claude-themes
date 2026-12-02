import type { PluginClientContext } from "@getpaseo/plugin/client";
import { stepSchema, toStep, type Step } from "../shared/steps";

export const KIND = "claude-step";
export const VERSION = 1;

export const dataSchema = stepSchema;

export default function contribute(client: PluginClientContext) {
  client.addTimelineTransformer({
    id: "claude-step",
    query: { itemType: "tool_call" },
    transform({ item }) {
      const step = toStep(item.detail, item.status);
      if (!step) return undefined;
      return {
        items: [
          {
            type: "plugin",
            kind: KIND,
            version: VERSION,
            data: step satisfies Step,
          },
        ],
      };
    },
  });

  return () => {};
}