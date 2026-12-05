import Link from "next/link";

export default function PublicationDoi({ publication }) {
    const { doi, doiPending, conferenceLink } = publication;
    if (!doi) {
        if (!/^https?:\/\/(?:www\.)?dbpia\.co\.kr\/journal\/articleDetail\?/i.test(conferenceLink)) return null;
        return <Link className="publication-link" href={conferenceLink} target="_blank">DBpia</Link>;
    }

    if (doiPending) {
        return (
            <span className="small text-muted">
                DOI {doi.replace("https://doi.org/", "")} (registration pending)
            </span>
        );
    }

    const label = doi.toLowerCase().startsWith("https://doi.org/10.48550/arxiv.") ? "arXiv DOI" : "DOI";
    return <Link className="publication-link" href={doi} title={doi} target="_blank">{label}</Link>;
}
