// Used by the Docker healthcheck, the deploy smoke test and the uptime monitor.
export function GET() {
  return Response.json({ status: "ok" });
}
