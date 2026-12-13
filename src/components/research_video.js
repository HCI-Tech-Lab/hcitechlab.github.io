import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CirclePlay, Search, X } from "lucide-react";
import { researchVideos } from "@/data/research_videos.mjs";
import { runtime, videoPath } from "@/data/video_catalog.mjs";
import styles from "@/styles/research_video.module.css";

export function VideoCard({ video, compact = false }) {
  return (
    <Link href={videoPath(video)} prefetch={false} className={compact ? styles.compact : styles.card}>
      <span className={styles.poster}>
        <img src={video.thumbnailUrl} loading="lazy" alt="" width="480" height="270" />
        <span className={styles.length}>{runtime(video)}</span>
      </span>
      <span className={styles.caption}>
        <span className={styles.label}>{video.shortTitle}</span>
        <span className={styles.cardQuestion}>{video.question}</span>
      </span>
    </Link>
  );
}

export function FeaturedVideoLink({ video }) {
  if (!video) return null;
  return (
    <Link href={videoPath(video)} className={styles.feature}>
      <CirclePlay size={26} aria-hidden />
      <span>
        <span className={styles.featureTitle}>{video.question}</span>
        <span className={styles.featureTime}>Watch {video.shortTitle} · {runtime(video)}</span>
      </span>
      <ArrowRight size={18} aria-hidden />
    </Link>
  );
}

const byDate = [...researchVideos].sort((a, b) => Date.parse(b.uploadDate) - Date.parse(a.uploadDate));
export function VideoLibrary() {
  const [query, setQuery] = useState("");
  const terms = query.toLowerCase().trim().split(/\s+/);
  const results = byDate.filter(video => {
    const text = [video.shortTitle, video.title, video.description, video.question].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });

  return (
    <section className={styles.library} id="videos" aria-labelledby="video-library-heading">
      <div className={styles.libraryHead}>
        <div>
          <h2 id="video-library-heading">Research videos</h2>
          <span role="status" className={styles.count}>
            {query.trim() ? results.length + " of " : ""}{byDate.length} videos
          </span>
        </div>
        <div className={styles.search}>
          <Search size={18} aria-hidden />
          <input type="text" inputMode="search" value={query} onChange={e => setQuery(e.target.value)}
            aria-label="Search research videos" placeholder="Search videos by project or topic" />
          {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={17} /></button>}
        </div>
      </div>
      <div className={styles.tiles}>
        {results.map(video => <VideoCard key={video.id} video={video} />)}
      </div>
      {!results.length && <p className={styles.empty}>No matching videos. Try a project name or a topic like “touch”.</p>}
    </section>
  );
}
