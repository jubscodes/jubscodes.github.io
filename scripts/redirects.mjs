// Writes the pages jubs.studio serves now: each old address forwards to its place on juliaburatto.com.
// GitHub Pages cannot send a 301, so every page is an instant meta refresh with a canonical link.
// The workshop slides are copied as they are. /claude-memory-graph/ is another repo's Pages site and is not touched here.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const out = "out";
const site = "https://juliaburatto.com";
const pages = {
  "index.html": "/",
  "about/index.html": "/about/",
  "projects/shippit/index.html": "/work/#shippit",
  "projects/chainless/index.html": "/work/#chainless",
  "projects/get-shit-pretty/index.html": "/work/#get-shit-pretty",
  "projects/heimdall/index.html": "/work/#earlier",
  "projects/luxy/index.html": "/work/#earlier",
  "404.html": "/", // any other old address
};

rmSync(out, { recursive: true, force: true });
for (const [file, path] of Object.entries(pages)) {
  const to = site + path;
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(
    join(out, file),
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Moved to juliaburatto.com</title>
<link rel="canonical" href="${to.split("#")[0]}">
<meta http-equiv="refresh" content="0; url=${to}">
</head>
<body><p>This page moved to <a href="${to}">${to}</a>.</p></body>
</html>
`,
  );
}
cpSync("public/slides", join(out, "slides"), { recursive: true });
cpSync("CNAME", join(out, "CNAME"));
