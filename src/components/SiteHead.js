import Head from "next/head";
import { channelUrl, playerUrl, videoPath } from "@/data/video_catalog.mjs";

const base = "https://hcitech.org";
const pages = {
  "/": ["HCI Tech Lab at KAIST – Haptics, XR & Physical AI", "Led by Professor Sang Ho Yoon at KAIST, HCI Tech Lab studies human-computer interaction, haptics, extended reality and physical AI."],
  "/team": ["People", "Meet the students, researchers, staff and alumni of HCI Tech Lab, led by Professor Sang Ho Yoon at KAIST."],
  "/projects": ["Research Projects", "Explore ongoing and completed HCI Tech Lab projects in interactive systems, sensing, haptics and extended reality at KAIST."],
  "/publications": ["Publications", "Browse peer-reviewed HCI Tech Lab conference papers and journal articles by year, with links to project pages, videos, DOIs and papers."],
  "/posters": ["Posters, Demos & Workshops", "Find posters, demos and workshop papers by HCI Tech Lab researchers at Korean and international conferences."],
  "/preprints": ["Preprints", "Read public preprints and forthcoming papers from HCI Tech Lab at KAIST and explore the research projects behind them."],
  "/research-overview": ["Research Overview", "Discover how the KAIST HCI Tech Lab develops sensing and haptic technologies to connect physical and digital experiences."],
  "/research-highlights": ["Research Highlights", "Watch demonstrations and explore selected HCI Tech Lab papers on touch, haptics, sensing and interaction in extended reality."],
  "/news": ["News", "Read news about HCI Tech Lab papers, conference presentations, awards, research opportunities and events at KAIST."],
  "/gallery": ["Gallery", "See photographs from HCI Tech Lab conference visits, research demonstrations, workshops and gatherings."],
  "/contact": ["Contact", "Find the HCI Tech Lab at KAIST in Daejeon, South Korea, and get in touch with the research group."],
  "/courses": ["Courses", "Explore KAIST courses taught by Sang Ho Yoon and find course schedules, readings and materials."],
  "/recruiting_graduate": ["Graduate Openings", "Learn about graduate research opportunities and how to apply to HCI Tech Lab at KAIST."],
};

const lab = {
  "@type": "ResearchOrganization", "@id": base + "/#lab", name: "HCI Tech Lab",
  alternateName: "Human-centered Interactive Technologies Lab",
  url: base + "/", logo: base + "/favicon.png",
  parentOrganization: { "@type": "CollegeOrUniversity", name: "KAIST", url: "https://www.kaist.ac.kr/en/" },
  sameAs: ["https://github.com/HCI-Tech-Lab", channelUrl],
  member: { "@type": "Person", "@id": "https://sanghoy.com/#person", name: "Sang Ho Yoon", url: "https://sanghoy.com/" },
};

export default function SiteHead({ router, data }) {
  const route = router.pathname;
  let entry = pages[route];
  let path = route;
  const course = data.course_info;
  const video = route === "/videos/[slug]" && data.video;
  if (video) {
    path = videoPath(video);
    entry = [video.shortTitle + " – " + video.question, video.description];
  } else if (course) {
    entry = [course.code + " – " + course.title, "Course schedule, readings and materials for " + course.title + " (" + course.code + ") at KAIST."];
    path = route.replace("[code]", encodeURIComponent(course.code.toLowerCase()));
  } else if (route === "/internship/[slug]" && data.data?.period) {
    entry = [data.data.period + " Undergraduate Research Internship", data.data.period + " internship projects, eligibility and application information at HCI Tech Lab, KAIST."];
    path = "/internship/" + data.slug;
  }
  if (!entry || data.redirectTo) return (
    <Head>
      <title>{(data.redirectTo ? "Page Moved" : "Page Not Found") + " | HCI Tech Lab"}</title>
      <meta name="robots" content="noindex" />
    </Head>
  );
  const title = entry[0] + (path === "/" ? "" : " | HCI Tech Lab at KAIST");
  const description = entry[1];
  const url = base + path;
  const image = video ? video.thumbnailUrl : base + "/Logo_White.png";
  const videoId = url + "#video";
  const json = {
    "@context": "https://schema.org",
    "@graph": [
      ...(path === "/" ? [lab, { "@type": "WebSite", "@id": base + "/#website", url, name: "HCI Tech Lab", publisher: { "@id": lab["@id"] } }] : []),
      {
        "@type": "WebPage", name: title, url, description, isPartOf: { "@id": base + "/#website" },
        publisher: { "@id": lab["@id"] },
        ...(video && { mainEntity: { "@id": videoId } }),
      },
      ...(video ? [lab, {
        "@type": "VideoObject", "@id": videoId, name: video.title, url, description,
        thumbnailUrl: video.thumbnailUrl, uploadDate: video.uploadDate,
        author: { "@type": "Organization", name: lab.name, url: channelUrl },
        duration: "PT" + video.seconds + "S", embedUrl: playerUrl(video),
        publisher: { "@id": lab["@id"] },
      }] : []),
    ],
  };
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={video ? "video.other" : "website"} />
      {video && <meta property="og:video" content={playerUrl(video)} />}
      {video && <meta property="og:video:type" content="text/html" />}
      {video && <meta property="og:image:alt" content={video.title} />}
      <meta property="og:site_name" content="HCI Tech Lab" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content={video ? "summary_large_image" : "summary"} />
      <script type="application/ld+json" key="site-identity" dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }} />
    </Head>
  );
}
