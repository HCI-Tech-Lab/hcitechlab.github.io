import Head from "next/head";
import { useState, useEffect, useRef } from 'react';
import SectionContainer from '@/components/section_container';
import { news } from '../data/news_data';

// Helper function to color-code the badges
const getCategoryColor = (category) => {
    if (!category) return '#1260de'; 
    const lower = category.toLowerCase();
    if (lower.includes('position')) return '#008924ff'; 
    if (lower.includes('opening')) return '#6c757d'; 
    if (lower.includes('news')) return '#000000ff'; 
    if (lower.includes('award')) return '#c4c732ff'; 
    return '#1260de';
};

function newsId(item) {
    return "news-" + (item.date + "-" + item.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

function newsArticle(item) {
    const published = new Date(item.date + " 00:00:00 UTC");
    return {
        "@type": "NewsArticle",
        "@id": "https://hcitech.org/news#" + newsId(item),
        headline: item.title,
        ...(Number.isFinite(published.valueOf()) && { datePublished: published.toISOString().slice(0, 10) }),
        ...(item.images?.length && { image: item.images.slice(0, 2).map(path => new URL(path, "https://hcitech.org/").href) }),
        author: { "@type": "ResearchOrganization", "@id": "https://hcitech.org/#lab", name: "HCI Tech Lab", url: "https://hcitech.org/" }
    };
}

export default function News() {
    const [selectedNews, setSelectedNews] = useState(null);
    const dialogRef = useRef(null);
    const closeButtonRef = useRef(null);
    const openerRef = useRef(null);

    useEffect(() => {
        if (!selectedNews) return;

        const dialog = dialogRef.current;
        const opener = openerRef.current;
        const previousOverflow = document.body.style.overflow;
        dialog.showModal();
        closeButtonRef.current.focus();
        document.body.style.overflow = 'hidden';

        return () => {
            dialog.close();
            document.body.style.overflow = previousOverflow;
            opener?.focus();
        };
    }, [selectedNews]);

    // --- Pagination State ---
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20; 

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = news.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(news.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);
    const handleNext = () => { if (currentPage < totalPages) setCurrentPage(currentPage + 1); };

    const getPageNumbers = () => {
        const pages = [];
        if (totalPages <= 5) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            if (currentPage <= 3) {
                pages.push(1, 2, 3, 4, '...', totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
            } else {
                pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
            }
        }
        return pages;
    };

    return (
        <SectionContainer>
            <Head>
                <script type="application/ld+json" key="news" dangerouslySetInnerHTML={{
                    __html: JSON.stringify({ "@context": "https://schema.org", "@graph": currentItems.map(newsArticle) }).replace(/</g, "\\u003c")
                }} />
            </Head>
            <div style={{ width: '50px', height: '5px', backgroundColor: '#1260de', marginBottom: '10px' }}></div>
            <h2 style={{ fontWeight: '800', marginBottom: '30px' }}>All News</h2>

            {/* News Grid */}
            <div className="news-grid">
                {currentItems.map((item, index) => (
                    <div 
                        className="news-grid-card"
                        id={newsId(item)}
                        key={index}
                        onClick={(event) => {
                            if (event.target.closest('a')) return;
                            openerRef.current = event.currentTarget.querySelector('.news-card-title');
                            setSelectedNews(item);
                        }}
                        style={{ cursor: 'pointer', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}
                    >
                        <div className="d-flex gap-2 mb-2 align-items-center">
                            {item.icon && <img loading="lazy" decoding="async" alt="icon" src={item.icon} width={20} height={20} style={{ objectFit: 'contain' }} />}
                            <span className="tag-badge" style={{ backgroundColor: getCategoryColor(item.category || "News") }}>
                                {item.category || "News"}
                            </span>
                            {item.status && <span className="tag-badge" style={{ backgroundColor: '#6c757d', color: '#ffffffff' }}>{item.status}</span>}
                        </div>

                        <h5 style={{ fontSize: '1rem', marginBottom: '10px', lineHeight: '1.4' }}>
                            <button
                                type="button"
                                className="news-card-title border-0 bg-transparent p-0 text-start fw-bold"
                                aria-haspopup="dialog"
                            >
                                {item.title}
                            </button>
                        </h5>
                        <div style={{ fontSize: '0.85rem', color: '#999', marginBottom: '15px' }}>{item.date}</div>
                        
                        <div style={{ fontSize: '0.8rem', color: '#555', flex: 1, marginBottom: '15px' }}>
                            {/* If there is extraContent, we truncate the preview. If not, we show the whole thing. */}
                            {item.extraContent && item.content.length > 120 ? item.content.substring(0, 120) + '...' : item.content}
                        </div>

                        {item.images && item.images.length > 0 && (
                            <div className="d-flex gap-2 mt-auto">
                                {item.images.slice(0, 2).map((src, i) => (
                                 <img loading="lazy" decoding="async"
                                        key={i} 
                                        src={src} 
                                        alt="news-thumb" 
                                        style={{ 
                                            flex: 1, 
                                            minWidth: 0, 
                                            height: '100%', 
                                            objectFit: 'cover', 
                                            borderRadius: '6px', 
                                            border: '1px solid #eee' 
                                        }} 
                                    />                               
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div className="d-flex flex-wrap justify-content-center align-items-center mt-5 mb-4" style={{ gap: '4px' }}>
                    {getPageNumbers().map((number, index) => (
                        number === '...' ? (
                            <span key={`ellipsis-${index}`} style={{ padding: '8px 12px', color: '#333' }}>...</span>
                        ) : (
                            <button
                                key={number}
                                onClick={() => paginate(number)}
                                style={{ 
                                    padding: '6px 14px', borderRadius: '0', cursor: 'pointer', border: '1px solid #333',
                                    fontSize: '0.9rem', fontWeight: '500', transition: 'all 0.2s ease',
                                    backgroundColor: currentPage === number ? '#ffffff' : '#2b2b2b',
                                    color: currentPage === number ? '#2b2b2b' : '#ffffff',
                                }}
                            >
                                {number}
                            </button>
                        )
                    ))}
                    <button 
                        onClick={handleNext} disabled={currentPage === totalPages}
                        style={{ 
                            padding: '6px 14px', border: '1px solid #333', borderRadius: '0', fontSize: '0.9rem', fontWeight: '500', marginLeft: '4px',
                            backgroundColor: currentPage === totalPages ? '#f8f9fa' : '#2b2b2b',
                            color: currentPage === totalPages ? '#ccc' : '#ffffff',
                            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                        }}
                    >
                        NEXT &raquo;
                    </button>
                </div>
            )}

            {/* EXPANDED MODAL POP-UP */}
            {selectedNews && (
                <dialog
                    ref={dialogRef}
                    className="news-dialog"
                    aria-labelledby="news-dialog-title"
                    onCancel={(event) => {
                        event.preventDefault();
                        setSelectedNews(null);
                    }}
                    onClick={(event) => {
                        if (event.target === event.currentTarget) setSelectedNews(null);
                    }}
                >
                    <div 
                        className="modal-content" 
                        style={{
                            backgroundColor: '#fff', borderRadius: '12px',
                            width: '100%', maxWidth: 'none', padding: 0,
                            maxHeight: '85vh',
                            overflow: 'hidden', // Clip children so rounded corners stay rounded
                            display: 'flex', flexDirection: 'column',
                            position: 'relative', boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                        }}
                    >
                        {/* Close 'X' Button (stays fixed while content scrolls) */}
                        <button 
                            type="button"
                            ref={closeButtonRef}
                            className="close-btn" 
                            aria-label="Close news details"
                            onClick={() => setSelectedNews(null)}
                            style={{
                                position: 'absolute', top: '15px', right: '20px', zIndex: 1,
                                background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#666'
                            }}
                        >
                            ✖
                        </button>

                        {/* Inner scroll container — scrollbar lives inside the rounded box */}
                        <div style={{ overflowY: 'auto', padding: '30px' }}>

                        {/* Badges inside the modal */}
                        <div className="d-flex gap-2 mb-3 align-items-center">
                            {selectedNews.icon && <img loading="lazy" decoding="async" alt="icon" src={selectedNews.icon} width={24} height={24} style={{ objectFit: 'contain' }} />}
                            <span className="tag-badge" style={{ backgroundColor: getCategoryColor(selectedNews.category || "News"), padding: '4px 10px', color: '#fff', borderRadius: '4px', fontSize: '0.85rem' }}>
                                {selectedNews.category || "News"}
                            </span>
                            {selectedNews.status && <span className="tag-badge text-bg-secondary">{selectedNews.status}</span>}
                        </div>

                        {/* Modal Content */}
                        <h2 id="news-dialog-title" style={{ fontWeight: 'bold', marginBottom: '10px' }}>{selectedNews.title}</h2>
                        <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '20px' }}>{selectedNews.date}</div>
                        
                        <div style={{ fontSize: '1rem', color: '#333', lineHeight: '1.6', marginBottom: '20px' }}>
                            {selectedNews.content}
                            {/* If extra content exists, render it here safely */}
                            {selectedNews.extraContent && (
                                <div className="mt-3">
                                {selectedNews.extraContent}
                            </div>
                            )}
                        </div>

                        {/* Larger Images in Modal */}
                        {selectedNews.images && selectedNews.images.length > 0 && (
                            <div className="d-flex flex-column gap-3 mt-4">
                                {selectedNews.images.map((src, i) => (
                                    <img loading="lazy" decoding="async"
                                        key={i} 
                                        src={src} 
                                        alt="news-large" 
                                        style={{ width: '100%', borderRadius: '8px', border: '1px solid #eee' }} 
                                    />
                                ))}
                            </div>
                        )}
                        </div>
                    </div>
                </dialog>
            )}
        </SectionContainer>
    );
}
