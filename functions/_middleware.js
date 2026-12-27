// Cloudflare Pages Function middleware.
// Set SCANNER_PASSWORD as an encrypted Pages environment variable.
// This protects the HTML page and every scanner asset/API route.
export async function onRequest({ request, env, next }) {
  const expectedPassword = env.SCANNER_PASSWORD;

  if (typeof expectedPassword === "string" && expectedPassword.length > 0) {
    const authorization = request.headers.get("Authorization") || "";
    const match = authorization.match(/^Basic\s+(.+)$/i);

    if (match) {
      try {
        const decoded = atob(match[1]);
        const separator = decoded.indexOf(":");
        if (separator >= 0) {
          const suppliedPassword = decoded.slice(separator + 1);
          if (suppliedPassword === expectedPassword) {
            return next();
          }
        }
      } catch {
        // Invalid Basic Auth encoding: continue to the challenge below.
      }
    }
  }

  return new Response("Password required to access GS22 Options Scanner.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="GS22 Options Scanner", charset="UTF-8"',
      "Cache-Control": "no-store, private",
      "Pragma": "no-cache",
    },
  });
}
