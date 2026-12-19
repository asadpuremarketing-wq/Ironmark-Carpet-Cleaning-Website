// Tells Bing and other IndexNow search engines about every page in the live sitemap.
// Run after publishing new or changed pages: npm run indexnow
const site = "https://www.ironmarkcarpetcleaning.ca";
const key = "7c1e4b9a52d84f06b3e1a9d7c60f28e5"; // public by design; must match public/<key>.txt

const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(`${urlList.length} URLs submitted: HTTP ${res.status} ${await res.text()}`);
if (!res.ok) process.exit(1);
