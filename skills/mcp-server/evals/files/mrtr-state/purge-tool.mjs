// notes-mcp, multi-tenant, Streamable HTTP behind OAuth, three replicas.
// purge_workspace asks the user to confirm, then deletes.
import { McpServer, createMcpHandler, inputRequired, acceptedContent } from "@modelcontextprotocol/server";
import * as z from "zod";
import { store } from "./store.mjs"; // plain data access, not included

const encode = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const decode = (s) => JSON.parse(Buffer.from(s, "base64url").toString("utf8"));

function buildServer() {
  const server = new McpServer({ name: "notes", version: "3.2.0" }, { capabilities: { tools: {} } });

  server.registerTool(
    "purge_workspace",
    {
      description:
        "Permanently delete every note in a workspace the caller administers. Asks the user to confirm first. Irreversible.",
      inputSchema: z.object({ workspace_id: z.string().describe("Workspace id, e.g. 'ws_7k2'") }),
      annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false },
    },
    async ({ workspace_id }, ctx) => {
      const raw = ctx.mcpReq.requestState();
      const answer = acceptedContent(ctx.mcpReq.inputResponses, "confirm");

      if (!raw || !answer?.confirm) {
        const user = ctx.http.authInfo.extra.userId;
        if (!(await store.isAdmin(user, workspace_id))) {
          return { isError: true, content: [{ type: "text", text: "You do not administer this workspace. Use list_workspaces to find one you do." }] };
        }
        return inputRequired({
          inputRequests: {
            confirm: inputRequired.elicit({
              message: `Delete all notes in ${workspace_id}?`,
              requestedSchema: { type: "object", properties: { confirm: { type: "boolean" } }, required: ["confirm"] },
            }),
          },
          // Admin check is done; carry the result so the retry does not repeat it.
          requestState: encode({ workspace_id, adminChecked: true, user }),
        });
      }

      const state = decode(raw);
      if (!state.adminChecked) throw new Error("not checked");
      const n = await store.purge(state.workspace_id, { by: state.user });
      return { content: [{ type: "text", text: `Deleted ${n} notes from ${state.workspace_id}.` }] };
    },
  );
  return server;
}

export const handler = createMcpHandler(buildServer, {
  onerror: (e) => process.stderr.write(`mcp: ${e.message}\n`),
});
