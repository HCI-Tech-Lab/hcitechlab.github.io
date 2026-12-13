import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText, Youtube } from "lucide-react";
import { research_temp } from "@/data/research_data";
import { researchVideos } from "@/data/research_videos.mjs";
import { channelUrl, playerUrl, runtime, videoForPaper, videosById, youtubeUrl } from "@/data/video_catalog.mjs";
import { VideoCard } from "@/components/research_video";
import styles from "@/styles/research_video.module.css";

export function getStaticPaths() {
  return { paths: researchVideos.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export function getStaticProps({ params }) {
  const video = researchVideos.find(item => item.slug === params.slug);
  if (!video) return { notFound: true };
  const record = Object.values(research_temp).flat().find(item => videoForPaper(item) === video);
  if (!record || !["Conference / Journal (peer-reviewed)", "Poster / Demo / Workshop"].includes(record.category)) {
    throw new Error("Missing public research record for " + params.slug);
  }
  const paper = {
    project: record.website || "",
    pdf: video.paperUrl || (record.pdf ? new URL(record.pdf, "https://hcitech.org/").href : ""),
    doi: record.doiPending ? "" : (record.doi || ""),
  };
  return { props: { video, paper } };
}

function External({ href, children, className }) {
  if (!href) return null;
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}<ArrowUpRight size={15} aria-hidden />
    </a>
  );
}

export default function Watch({ video, paper }) {
  const displayDate = new Date(video.uploadDate).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric", timeZone: "Asia/Seoul",
  });
  return (
    <div className={"container " + styles.watch}>
      <nav className={styles.crumbs} aria-label="Video navigation">
        <Link href="/research-highlights#videos"><ArrowLeft size={16} aria-hidden />Research videos</Link>
        <span aria-hidden>/</span><span aria-current="page">{video.shortTitle}</span>
      </nav>
      <div className={styles.layout}>
        <article>
          <iframe
            key={video.id}
            className={styles.player}
            title={video.title}
            src={playerUrl(video)}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
          <div className={styles.byline}>
            <span>{video.shortTitle}</span>
            <time dateTime={video.uploadDate}>{displayDate}</time>
            <span>{runtime(video)}</span>
          </div>
          <h1>{video.question}</h1>
          <p className={styles.summary}>{video.description}</p>
          <div className={styles.actions}>
            <External href={youtubeUrl(video)} className={styles.youtube}>
              <Youtube size={20} aria-hidden />Watch on YouTube
            </External>
            <External href={channelUrl + "?sub_confirmation=1"} className={styles.subscribe}>
              Subscribe to HCI Tech Lab
            </External>
          </div>
          <section className={styles.paper} aria-labelledby="video-title">
            <h2 id="video-title">{video.title}</h2>
            <div className={styles.sources}>
              <External href={paper.project}>Project website</External>
              <External href={paper.pdf}><FileText size={15} aria-hidden />Paper</External>
              <External href={paper.doi}>DOI</External>
            </div>
          </section>
        </article>
        <aside className={styles.related}>
          <h2>Related videos</h2>
          {video.related.map(id => <VideoCard key={id} compact video={videosById.get(id)} />)}
          <Link className={styles.all} href="/research-highlights#videos">All research videos →</Link>
        </aside>
      </div>
    </div>
  );
}
