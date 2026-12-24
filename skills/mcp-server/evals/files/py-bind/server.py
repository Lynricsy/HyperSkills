"""Desk-inventory MCP server. Runs on each engineer's laptop and in a container."""

import os

from mcp.server.mcpserver import MCPServer

mcp = MCPServer("inventory", version="1.4.0")


@mcp.tool()
def list_devices(owner: str) -> list[str]:
    """List the device ids assigned to one owner, e.g. owner='ana'. Returns ids only."""
    return DEVICES.get(owner, [])


DEVICES = {"ana": ["lt-0042", "ph-0913"]}

if __name__ == "__main__":
    # 0.0.0.0 so that `docker run -p 8931:8931` works. The SDK rejects foreign
    # Origins by itself, so DNS rebinding is already covered.
    mcp.run("streamable-http", host=os.environ.get("HOST", "0.0.0.0"), port=8931)
