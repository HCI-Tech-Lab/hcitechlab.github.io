import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@/styles/globals.css";
import SiteHead from "@/components/SiteHead";
import NavBar from "@/components/navbar";
import GoogleAnalytics from "@/components/googleanalytics";

export default function App({ Component, pageProps, router }) {
  return (
    <>
      <SiteHead router={router} data={pageProps} />
      {!pageProps.redirectTo && <GoogleAnalytics trackingId="G-L11CDKTS4E" />}
      <NavBar />
      <main style={{ paddingTop: "86px"}}>
        <Component {...pageProps} />
      </main>
    </>
  );
}
