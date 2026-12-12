import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@/styles/globals.css";
import Head from "next/head";
import NavBar from "@/components/navbar";
import GoogleAnalytics from "@/components/googleanalytics";

const pageNames = {
  "/": "Home",
  "/team": "Team",
  "/publications": "Publications",
  "/research-overview": "Research Overview",
  "/research-highlights": "Research Highlights",
  "/projects": "Projects",
  "/news": "News",
  "/gallery": "Gallery",
  "/courses": "Courses",
  "/contact": "Contact",
  "/recruiting_graduate": "Graduate Openings",
  "/404": "404 – Page Not Found",
};

function pageTitle(pathname, props) {
  const course = props.course_info;
  if (course) return `${course.code} – ${course.title} | HCI Tech Lab`;
  if (pathname === "/internship/[slug]" && props.data?.period) {
    return `${props.data.period} Undergraduate Research Internship | HCI Tech Lab`;
  }
  if (props.redirectTo) return "Page Moved | HCI Tech Lab";
  const name = pageNames[pathname] || (props.statusCode === 404 ? pageNames["/404"] : "");
  return name ? `${name} | HCI Tech Lab` : "HCI Tech Lab | KAIST";
}

export default function App({ Component, pageProps, router }) {
  return (
    <>
      <Head>
        <title>{pageTitle(router.pathname, pageProps)}</title>
      </Head>
      {!pageProps.redirectTo && <GoogleAnalytics trackingId="G-L11CDKTS4E" />}
      <NavBar />
      <main style={{ paddingTop: "86px"}}>
        <Component {...pageProps} />
      </main>
    </>
  );
}
