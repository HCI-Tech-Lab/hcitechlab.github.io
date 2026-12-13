import Head from "next/head";
import { internshipCalls } from "@/data/internship_data";

// GitHub Pages serves the exported .html files directly. Keep these old
// addresses working for bookmarks and links in previous course materials.
const redirects = {
  "course": "/courses",
  "News/CHI2025": "/publications#chi-2025",
  "course/GCT623_Spring2024": "/gct623/gct%20&%20mv%20623%20spring%202024",
  "course/CTP445_Spring2024": "/ctp445/ctp445%20spring%202024",
  "course/CTP445_Spring2022": "/ctp445/ctp445%20spring%202022",
  "course/GCT565_Fall2023": "/gct565/gct565%20fall%202023",
  "course/GCT722_Spring2025": "/gct722/gct722%20spring%202025",
  "recruiting/recruiting_graduate": "/recruiting_graduate",
  "recruiting/recruiting_under_2024": "/news",
  "research/2027/SenSys/UltraHapSense": "/research/2027/SenSys/UltraHapSense.pdf",
  // Punctuation included in links to the homepage in pasted text.
  ")": "/",
  ")에서": "/",
  ")...": "/",
  "''": "/",
};

export function getStaticPaths() {
  const paths = [...Object.keys(redirects), "internship/index", "recruiting_under"];
  return {
    paths: paths.map(path => ({ params: { legacy: path.split("/") } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const path = params.legacy.join("/");
  if (path === "internship/index" || path === "recruiting_under") {
    const latest = Object.keys(internshipCalls)[0];
    return { props: { redirectTo: latest ? `/internship/${latest}` : "/news" } };
  }
  if (!Object.hasOwn(redirects, path)) return { notFound: true };
  return { props: { redirectTo: redirects[path] } };
}

export default function LegacyPage({ redirectTo }) {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
        <meta httpEquiv="refresh" content={`0;url=${redirectTo}`} />
      </Head>
      <p className="container">This page has moved. <a href={redirectTo}>Continue to the new address</a>.</p>
    </>
  );
}
