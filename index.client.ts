import type { PluginClientContext } from "@getpaseo/plugin/client";
import themes from "./client/themes";
import steps from "./client/steps";
import { StepRow } from "./client/StepRow";
import { KIND as STEP_KIND, VERSION as STEP_VERSION, dataSchema } from "./client/steps";

export default function contribute(client: PluginClientContext) {
  themes(client);

  // Claude-style tool steps: one quiet "Read file.ts" row instead of a terminal block.
  steps(client);
  client.addTimelineRenderer({
    kind: STEP_KIND,
    version: STEP_VERSION,
    schema: dataSchema,
    Component: StepRow,
  });

  return () => {};
}