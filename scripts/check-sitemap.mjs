const url = process.argv[2] || "https://littleelse.club/sitemap.xml";
const checkAll = process.argv.includes("--all");
const userAgent =
  "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";

const response = await fetch(url, {
  redirect: "follow",
  headers: { "user-agent": userAgent, accept: "application/xml,text/xml,*/*" },
});
const body = await response.text();
const contentType = response.headers.get("content-type") || "";
const locs = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const lastmods = [...body.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(
  (match) => match[1],
);

const result = {
  url,
  status: response.status,
  contentType,
  bytes: Buffer.byteLength(body),
  locs: locs.length,
  lastmods: lastmods.length,
  firstLoc: locs[0],
};
console.log(JSON.stringify(result, null, 2));

let failed = false;
if (!response.ok) {
  console.error(`FAIL: HTTP ${response.status}`);
  failed = true;
}
if (!/^\s*<\?xml/.test(body)) {
  console.error("FAIL: response does not start with an XML declaration (SPA fallback?)");
  failed = true;
}
if (!/xml/i.test(contentType)) {
  console.error(`FAIL: content-type is ${contentType || "(missing)"}, expected XML`);
  failed = true;
}
if (!locs.length) {
  console.error("FAIL: no <loc> entries found");
  failed = true;
}
if (lastmods.length !== locs.length) {
  console.error("FAIL: not every URL has a lastmod");
  failed = true;
}

if (checkAll) {
  for (const loc of locs) {
    const page = await fetch(loc, {
      method: "HEAD",
      redirect: "follow",
      headers: { "user-agent": userAgent },
    });
    console.log(`${page.status} ${page.headers.get("content-type") || ""} ${loc}`);
    if (!page.ok) failed = true;
  }
}

process.exitCode = failed ? 1 : 0;
