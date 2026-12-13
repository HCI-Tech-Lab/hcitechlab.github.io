import { researchVideos } from "./research_videos.mjs";

export const channelUrl = "https://www.youtube.com/@HCI_Tech";
export const videoPath = ({ slug }) => "/videos/" + slug;
export const playerUrl = ({ id }) => "https://www.youtube-nocookie.com/embed/" + id;
export const youtubeUrl = ({ id }) => "https://www.youtube.com/watch?v=" + id;
export const runtime = ({ seconds }) => Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");

export const videosById = new Map(researchVideos.map(video => [video.id, video]));

export function videoForPaper({ video }) {
  if (!video) return;
  const url = new URL(video, "https://hcitech.org");
  const id = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v");
  return videosById.get(id);
}

export function validateCatalog() {
  const paths = new Set();
  for (const video of researchVideos) {
    const { id, slug, uploadDate, seconds, thumbnailUrl, related } = video;
    if (paths.has(slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
        || !/^[A-Za-z0-9_-]{11}$/.test(id) || videosById.get(id) !== video
        || !video.title || !video.question || !video.description || !video.shortTitle
        || !thumbnailUrl.startsWith("https://i.ytimg.com/vi/" + id + "/")
        || !Number.isInteger(seconds) || seconds < 1 || seconds > 28800
        || !Number.isFinite(Date.parse(uploadDate)) || Date.parse(uploadDate) > Date.now()
        || related.some(other => other === id || !videosById.has(other))
        || new Set(related).size !== related.length) {
      throw new Error("Invalid research video: " + slug);
    }
    paths.add(slug);
  }
}
