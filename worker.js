export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Small health check so IframeThing can confirm the Worker is online.
    if (url.pathname === "/api/status") {
      return Response.json({
        ok: true,
        app: "IframeThing",
        message: "Worker is running. Preview relay is not enabled."
      }, {
        headers: {
          "Cache-Control": "no-store",
          "Access-Control-Allow-Origin": "*"
        }
      });
    }

    // Serve the existing site files through this Worker.
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("IframeThing Worker is running. Static assets are not configured.", {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
};
