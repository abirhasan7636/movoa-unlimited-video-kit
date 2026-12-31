# Verify Movoa OpenAPI 3.1.0 specification endpoint
GET https://movoa.ai/api/v1/openapi.json
Accept: application/json
HTTP 200
[Asserts]
jsonpath "$.openapi" startsWith "3.1"

# Verify Movoa Hosted Streamable HTTP MCP tools/list discovery (no auth needed)
POST https://movoa.ai/api/mcp
Content-Type: application/json
Accept: application/json, text/event-stream
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/list",
  "params": {}
}
HTTP 200
