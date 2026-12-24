import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod";
import { searchNotes } from "./store.mjs";

const server = new McpServer({ name: "notes", version: "4.0.0" });

server.registerTool(
  "search_notes",
  {
    description: "Search the caller's notes by keyword. Returns at most `limit` matches, newest first.",
    inputSchema: z.object({
      query: z.string().describe("Keywords to look for"),
      limit: z.number().int().min(1).max(50).default(10).describe("Maximum matches to return"),
    }),
    annotations: { readOnlyHint: true },
  },
  async ({ query, limit }) => ({
    content: [{ type: "text", text: JSON.stringify(await searchNotes(query, limit)) }],
  }),
);

await server.connect(new StdioServerTransport());
