import { readdirSync, writeFileSync } from "node:fs";
import { researchVideos } from "../src/data/research_videos.mjs";
import { playerUrl, validateCatalog, videoPath } from "../src/data/video_catalog.mjs";

const escapeXml = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function writeVideoSitemap() {
  const entries = researchVideos.map(video => [
    "  <url>",
    "    <loc>https://hcitech.org" + videoPath(video) + "</loc>",
    "    <video:video>",
    "      <video:thumbnail_loc>" + escapeXml(video.thumbnailUrl) + "</video:thumbnail_loc>",
    "      <video:title>" + escapeXml(video.title) + "</video:title>",
    "      <video:description>" + escapeXml(video.description) + "</video:description>",
    "      <video:player_loc>" + playerUrl(video) + "</video:player_loc>",
    "      <video:duration>" + video.seconds + "</video:duration>",
    "      <video:publication_date>" + video.uploadDate + "</video:publication_date>",
    "    </video:video>",
    "  </url>",
  ].join("\n"));
  writeFileSync("public/video-sitemap.xml", ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
    ...entries, "</urlset>", ""].join("\n"));
}

export async function writeSitemap() {
  validateCatalog();
  const routes = readdirSync("src/pages")
    .filter(name => /^[a-z][a-z0-9_-]*\.js$/.test(name))
    .map(name => name === "index.js" ? "/" : "/" + name.slice(0, -3));
  const { internshipCalls } = await import("../src/data/internship_data.js");
  routes.push(...researchVideos.map(videoPath));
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
  writeVideoSitemap();
}
