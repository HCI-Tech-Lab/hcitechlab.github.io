import { readdirSync, writeFileSync } from "node:fs";

export async function writeSitemap() {
  const routes = readdirSync("src/pages")
    .filter(name => /^[a-z][a-z0-9_-]*\.js$/.test(name))
    .map(name => name === "index.js" ? "/" : "/" + name.slice(0, -3));
  const { internshipCalls } = await import("../src/data/internship_data.js");
  for (const slug of Object.keys(internshipCalls)) routes.push("/internship/" + slug);
  for (const file of readdirSync("src/data/course_data")) {
    if (!file.endsWith("_data.js")) continue;
    const course = file.slice(0, -8);
    const records = await import("../src/data/course_data/" + file);
    for (const { course_info } of records[course + "_data"]) {
      routes.push("/" + course + "/" + encodeURIComponent(course_info.code.toLowerCase()));
    }
  }
  const urls = routes.sort().map(path => "  <url><loc>https://hcitech.org" + path + "</loc></url>");
  writeFileSync("public/sitemap.xml", ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, "</urlset>", ""].join("\n"));
}
