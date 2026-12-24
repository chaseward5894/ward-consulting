// Tell Bing and other IndexNow search engines about the site's pages after a deploy.
// Usage: npm run indexnow            (submits every URL in the live sitemap)
//        npm run indexnow -- /a /b   (submits only these paths)
// The key file lives at public/<key>.txt; it is meant to be public.
const SITE = "https://wardconsultingco.com";
const KEY = "bb352ba50042f54a554e6e614bb3dcc7";

const paths = process.argv.slice(2);
let urls;
if (paths.length) {
  urls = paths.map((p) => (p.startsWith("http") ? p : `${SITE}${p.startsWith("/") ? p : `/${p}`}`));
} else {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
if (res.status >= 400) process.exit(1);
