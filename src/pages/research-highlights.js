import ResearchHeader from '@/components/research_header';
import HighlightedPublications from '@/components/highlighted_publications';
import { VideoLibrary } from '@/components/research_video';
import Link from 'next/link';

export default function ResearchHighlights() {
  return (
    <>
      <ResearchHeader current="highlights" />
      <div className="pb-5">
        <div className="container text-end mb-3">
          <Link href="#videos" className="section-link">All research videos ↓</Link>
        </div>
        <HighlightedPublications showHeader={false} />
        <div className="container">
          <VideoLibrary />
        </div>
      </div>
    </>
  );
}
