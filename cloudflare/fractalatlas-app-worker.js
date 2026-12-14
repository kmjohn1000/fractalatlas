// The Cloudflare Worker on fractalatlas.app (every path: route fractalatlas.app/*).
//
// - /.well-known/apple-app-site-association: the domain's universal-link file, served directly (Apple does not
//   follow redirects for it), so a tapped https://fractalatlas.app/open/#... link opens the iPhone app.
// - /open and /open/...: a shared view. Forwarded (302) to the web app; the browser keeps the #view through the
//   redirect, so https://fractalatlas.app/open/#v=1&... opens that view in the web app.
// - Everything else: forwarded (301) to the same path on fractalatlas.com, as the domain's old redirect did
//   (the App Store listing's /privacy.html and /support.html links, the home page).
//
// Paste this into the Worker in the Cloudflare dashboard. The domain's old redirect rule must be turned off,
// or it answers first and this never runs.

const APP_ID = "H78MX4XXX4.com.kmjohn.fractalexplorer";
const AASA = JSON.stringify({
  applinks: { details: [{ appIDs: [APP_ID], components: [{ "/": "/open" }, { "/": "/open/*" }] }] },
});
const WEB_APP = "https://kmjohn1000.github.io/fractal-web/";
const HOME = "https://fractalatlas.com";

export default {
  fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (path === "/.well-known/apple-app-site-association" || path === "/apple-app-site-association") {
      return new Response(AASA, { headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" } });
    }
    if (path === "/open" || path.startsWith("/open/")) return Response.redirect(WEB_APP + url.search, 302);
    return Response.redirect(HOME + path + url.search, 301);
  },
};
