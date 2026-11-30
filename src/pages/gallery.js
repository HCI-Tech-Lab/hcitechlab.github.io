import { useState, useEffect } from "react";
import SectionContainer from "@/components/section_container";
import baguetteBox from 'baguettebox.js';
// Make sure to import baguetteBox CSS in your app if you haven't globally!
// import 'baguettebox.js/dist/baguetteBox.min.css';

// ... (Keep your galleries object here exactly as you have it) ...

export default function Gallery() {
    // --- Pagination State ---
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12; // Lowered to 4 since we show ALL photos per event now
    
    const keys = Object.keys(galleries);
    const totalPages = Math.ceil(keys.length / itemsPerPage);

    // Calculate indices for slicing
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentKeys = keys.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);
    const handleNext = () => { if (currentPage < totalPages) setCurrentPage(currentPage + 1); };

    // Initialize lightbox popups. 
    // We put [currentPage] in the dependency array so it re-runs when we change pages!
    useEffect(() => {
        baguetteBox.run('.gallery-event-container');
    }, [currentPage]);

    // Dynamic Pagination Logic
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
            {/* Standardized Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 style={{ fontWeight: '800', margin: 0 }}>HCI Tech Lab Gallery</h2>
            </div>
            
            {/* Gallery Events Mapping */}
            <div className="gallery-wrapper">
                {currentKeys.map((key, index) => (
                    <div key={index} className="gallery-event-container mb-5 pb-4">
                        
                        {/* Event Title Header */}
                        <div className="d-flex align-items-center mb-4 mt-3">
                            {/* Applied the new custom class here */}
                            <h4 className="gallery-event-title">{key}</h4>
                            
                            {/* Keeping the elegant horizontal line next to it */}
                            <div style={{ flex: 1, height: "2px", backgroundColor: "#e2e8f0" }}></div>
                        </div>

                        {/* Masonry Grid for this specific event */}
                        <div className="masonry-grid">
                            {galleries[key].map((src, imgIndex) => (
                                <a 
                                    href={src} 
                                    key={imgIndex} 
                                    className="masonry-item" 
                                    data-caption={`${key}`}
                                >
                                    <img 
                                        src={src} 
                                        alt={`${key} photo ${imgIndex + 1}`} 
                                        loading="lazy" /* Improves performance by only loading images as they scroll into view */
                                    />
                                </a>
                            ))}
                        </div>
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
        </SectionContainer>
    );
}

const galleries = {
  "Nov 2026 (AsiaHaptics 2026, Songdo)": [
    "img/Lab/2611/asiahaptics/01.webp",
    "img/Lab/2611/asiahaptics/02.webp",
    "img/Lab/2611/asiahaptics/03.webp",
    "img/Lab/2611/asiahaptics/04.webp",
    "img/Lab/2611/asiahaptics/05.webp",
    "img/Lab/2611/asiahaptics/06.webp",
    "img/Lab/2611/asiahaptics/07.webp",
    "img/Lab/2611/asiahaptics/08.webp",
    "img/Lab/2611/asiahaptics/09.webp",
    "img/Lab/2611/asiahaptics/10.webp",
    "img/Lab/2611/asiahaptics/11.webp",
    "img/Lab/2611/asiahaptics/12.webp",
    "img/Lab/2611/asiahaptics/13.webp",
    "img/Lab/2611/asiahaptics/14.webp",
    "img/Lab/2611/asiahaptics/15.webp",
    "img/Lab/2611/asiahaptics/16.webp",
  ],
  "Nov 2026 (Farewell to Dr. Jinwook Kim)": [
    "img/Lab/2611/farewell-jinwook-kim/01.jpg",
    "img/Lab/2611/farewell-jinwook-kim/02.jpg",
    "img/Lab/2611/farewell-jinwook-kim/03.jpg",
    "img/Lab/2611/farewell-jinwook-kim/04.jpg",
    "img/Lab/2611/farewell-jinwook-kim/05.jpg",
  ],
  "Nov 2026 (UIST, Detroit)": [
    "img/Lab/2611/UIST/01.webp",
    "img/Lab/2611/UIST/02.webp",
    "img/Lab/2611/UIST/03.webp",
    "img/Lab/2611/UIST/04.webp",
    "img/Lab/2611/UIST/05.webp",
    "img/Lab/2611/UIST/06.jpg",
    "img/Lab/2611/UIST/07.webp",
    "img/Lab/2611/UIST/08.webp",
  ],
  "Oct 2026 (UbiComp, Shanghai)": [
    "img/Lab/2610/UbiComp2026_1.jpg",
    "img/Lab/2610/UbiComp2026_2.jpg",
    "img/Lab/2610/UbiComp2026_3.jpg",
    "img/Lab/2610/UbiComp2026_4.jpg",
    "img/Lab/2610/UbiComp2026_5.jpg",
    "img/Lab/2610/UbiComp2026_6.jpg",
    "img/Lab/2610/UbiComp2026_7.jpg",
    "img/Lab/2610/UbiComp2026_8.jpg",
    "img/Lab/2610/UbiComp2026_9.jpg",
    "img/Lab/2610/UbiComp2026_10.jpg",
    "img/Lab/2610/UbiComp2026_11.jpg",
  ],
  "Oct 2026 (ISMAR, Italy)": [
    "img/Lab/2610/ISMAR2026_1.jpg",
    "img/Lab/2610/ISMAR2026_2.jpg",
    "img/Lab/2610/ISMAR2026_3.jpg",
    "img/Lab/2610/ISMAR2026_4.jpg",
    "img/Lab/2610/ISMAR2026_5.jpg",
    "img/Lab/2610/ISMAR2026_6.jpg",
    "img/Lab/2610/ISMAR2026_7.jpg",
    "img/Lab/2610/ISMAR2026_Award1.jpg",
    "img/Lab/2610/ISMAR2026_Award2.jpg",
  ],
  "Aug 2026 (BrainLink, Incheon)": [
    "img/Lab/2608/Brain1.jpg",
    "img/Lab/2608/Brain2.jpg",
    "img/Lab/2608/Brain3.jpg",
    "img/Lab/2608/Brain4.jpg",
    "img/Lab/2608/Brain5.jpg",
    "img/Lab/2608/Brain6.jpg",
    "img/Lab/2608/Brain7.jpg",
    "img/Lab/2608/Brain8.jpg",
  ],
  "Jul 2026 (KHC, Seoul)": [
    "img/Lab/2608/KHC1.jpg",
    "img/Lab/2608/KHC2.jpg",
    "img/Lab/2608/KHC3.jpg",
    "img/Lab/2608/KHC4.jpg",
    "img/Lab/2608/KHC5.jpg",
  ],
  "Jul 2026 (Google, KAIST)": [
    "img/Lab/2607/GoogleAI1.jpg",
    "img/Lab/2607/GoogleAI2.jpg",
  ],
  "Jul 2026 (YES, Busan)": [
    "img/Lab/2607/Yes1.jpg",
    "img/Lab/2607/Yes2.jpg",
    "img/Lab/2607/Yes3.jpg",
    "img/Lab/2607/Yes4.jpg",
  ],
  "Jul 2026 (External Visit, Prof.Thad Starner)": [
    "img/Lab/2607/Thad1.jpg",
    "img/Lab/2607/Thad2.jpg",
  ],
  "Jul 2026 (External Visit, Hyundai Motors Group)": [
    "img/Lab/2607/Hyundai3.jpg",
    "img/Lab/2607/Hyundai2.jpg",
    "img/Lab/2607/Hyundai1.jpg"
  ],
  "Jul 2026 (Lab Move)": [
    "img/Lab/2607/old.jpg",
  ],
    "Jun 2026 (KCC, Jeju)": [
    "img/Lab/2606/KCC1.jpg",
    "img/Lab/2606/KCC2.jpg",
    "img/Lab/2606/KCC3.jpg",
    "img/Lab/2606/KCC4.jpg",
  ],
  "Jun 2026 (External Visit, TAICHI)": [
    "img/Lab/2606/Visit1.jpg",
    "img/Lab/2606/Visit2.jpg",
  ],
  "Jun 2026 (UIST PC Meeting, Seoul)": [
    "img/Lab/2606/UIST.jpg"
  ],
  "Jun 2026 (Shonan Meeting, Japan)": [
    "img/Lab/2606/Shonan.jpg"
  ],
  "Jun 2026 (Thesis Presentation)": [
    "img/Lab/2606/Thesis0.jpg",
    "img/Lab/2606/Thesis1.jpg",
    "img/Lab/2606/Thesis2.jpg",
    "img/Lab/2606/Thesis3.jpg",
  ],
  "Jun 2026 (External Visit, Prof.Jin Ryong Kim)": [
    "img/Lab/2606/Visit10.jpg",
    "img/Lab/2606/Visit12.jpg",
    "img/Lab/2606/Visit11.jpg"
  ],
  "Jun 2026 (ETRA, Morocco)": [
    "img/Lab/2606/ETRA1.jpg",
    "img/Lab/2606/ETRA2.jpg"
  ],
  "May 2026 (Teacher's Day)": [
    "img/Lab/2605/Teacher0.JPG",
    "img/Lab/2605/Teacher1.JPG",
    "img/Lab/2605/Teacher2.JPG",
    "img/Lab/2605/Teacher3.JPG",
    "img/Lab/2605/Teacher4.JPG",
    "img/Lab/2605/Teacher5.JPG",
  ],
  "Apr 2026 (Lab Retreat)": [
    "img/Lab/2604/SP1.jpg",
    "img/Lab/2604/SP2.jpg",
  ],
  "Apr 2026 (CHI, Spain)": [
    "img/Lab/2604/CHI1.jpg",
    "img/Lab/2604/CHI2.jpg",
    "img/Lab/2604/CHI3.jpg",
    "img/Lab/2604/CHI4.jpg",
    "img/Lab/2604/CHI5.jpg",
    "img/Lab/2604/CHI6.jpg",
  ],
  "Mar 2026 (VR, Daegu)": [
    "img/Lab/2603/VR1.jpg",
    "img/Lab/2603/VR2.jpg",
    "img/Lab/2603/VR3.jpeg",
    "img/Lab/2603/VR4.jpeg",
    "img/Lab/2603/VR5.jpeg",
  ],
  "Mar 2026 (External Visit, Mar Gonzalez)": [
    "img/Lab/2603/G1.jpg",
    "img/Lab/2603/G2.jpg",
    "img/Lab/2603/G3.jpg",
  ],
  "Feb 2026 (Graduation)": [
    "img/Lab/2602/Grad_1.jpg",
    "img/Lab/2602/Grad_2.jpg",
    "img/Lab/2602/Grad_3.jpg",
    "img/Lab/2602/Grad_4.jpg",
  ],
  "Jan 2026 (HCI Korea, Hongcheon)": [
    "img/Lab/2601/1.jpg",
    "img/Lab/2601/2.jpg",
    "img/Lab/2601/3.jpg",
    "img/Lab/2601/4.jpg",
    "img/Lab/2601/5.jpg",
  ],
  "Jan 2026 (External Visit, Prof.Chaeyong Park)": [
    "img/Lab/2601/CY_Visit.jpg",
  ],
  "Dec 2025 (End of Year Gathering)": [
    "img/Lab/2512/EOY.png",
    "img/Lab/2512/EOY1.png",
  ],
  "Dec 2025 (External Visit, Prof.Yitian Shao)": [
    "img/Lab/2512/YItian_Visit1.jpg",
    "img/Lab/2512/Yitian_Visit2.jpg",
    "img/Lab/2512/Yitian_Visit3.jpg",
  ],

  "Nov 2025 (External Visit, Distinguished professors from Denmark)": [
    "img/Lab/2511/Denmark1.jpg",
    "img/Lab/2511/Denmark2.jpg",
    "img/Lab/2511/Denmark3.jpg",
    "img/Lab/2511/Denmark4.jpg",
    "img/Lab/2511/Denmark5.jpg",
    "img/Lab/2511/Denmark6.jpg",
    "img/Lab/2511/Denmark7.jpg",
  ],
  "Oct 2025 (External Visit, Google, Aarhus Univ., MIT)": [
    "img/Lab/2509/GoogleVisit1.png",
    "img/Lab/2509/GoogleVisit2.jpg",
    "img/Lab/2509/GoogleVisit3.jpg",
    "img/Lab/2509/GoogleVisit4.jpg",
    "img/Lab/2510/Kenvisit1.jpg",
    "img/Lab/2510/Kenvisit2.jpg",
    "img/Lab/2510/Kenvisit3.jpg",
    "img/Lab/2510/mitvisit1.jpg",
    "img/Lab/2510/mitvisit2.jpg",
    "img/Lab/2510/mitvisit3.jpg",
  ],
  "Oct 2025 (ISMAR, Daejeon)": [
    "img/Lab/2510/ISMAR0.jpg",
    "img/Lab/2510/ISMAR1.jpg",
    "img/Lab/2510/ISMAR2.jpg",
    "img/Lab/2510/ISMAR3.jpg",
    "img/Lab/2510/ISMAR4.jpg",
    "img/Lab/2510/ISMAR5.jpg",
    "img/Lab/2510/ISMAR6.jpg",
    "img/Lab/2510/ISMAR7.jpg",
    "img/Lab/2510/ISMAR8.jpg",
    "img/Lab/2510/ISMAR9.jpg",
  ],
  "Sep 2025 (UIST, Busan)": [
    "img/Lab/2509/UIST1.jpg",
    "img/Lab/2509/UIST2.jpg",
    "img/Lab/2509/UIST3.jpg",
    "img/Lab/2509/UIST4.jpg",
    "img/Lab/2509/UIST6.jpg",
    "img/Lab/2509/UIST7.jpg",
    "img/Lab/2509/UIST8.jpg",
    "img/Lab/2509/UIST9.jpg",
    "img/Lab/2509/UIST10.jpg",
    "img/Lab/2509/UIST11.jpg",
    "img/Lab/2509/UIST12.jpg",
  ],
  "Sep 2025 (PreUIST, KAIST)": [
    "img/Lab/2509/PreUIST0.jpg",
    "img/Lab/2509/PreUIST1.jpg",
    "img/Lab/2509/PreUIST2.jpg",
    "img/Lab/2509/PreUIST3.jpg",
    "img/Lab/2509/PreUIST4.jpg",
    "img/Lab/2509/PreUIST5.jpg",
  ],
  "Jul 2025 (External Visit, Distinguished professors from China)": [
    "img/Lab/2507/Beihang1.jpg",
    "img/Lab/2507/Beihang2.jpg",
    "img/Lab/2507/Beihang3.jpg",
    "img/Lab/2507/Beihang4.jpg",
    "img/Lab/2507/Beihang5.jpg",
  ],
  "Jul 2025 (WHC, Suwon)": [
    "img/Lab/2507/WHC1.jpg",
    "img/Lab/2507/WHC2.jpg",
    "img/Lab/2507/WHC3.jpg",
    "img/Lab/2507/WHC4.jpg",
    "img/Lab/2507/WHC5.jpg",
    "img/Lab/2507/WHC6.jpg",
    "img/Lab/2507/WHC7.jpg",
    "img/Lab/2507/WHC8.jpg",
    "img/Lab/2507/WHC9.jpg",
    "img/Lab/2507/WHC10.jpg",
  ],
    "Jul 2025 (KCC, Jeju)": [
    "img/Lab/2507/KCC.jpg",
    "img/Lab/2507/KCC1.jpg",
    "img/Lab/2507/KCC2.jpg",
    "img/Lab/2507/KCC3.jpg",
  ],
  "May 2025 (Teacher's Day)": [
    "img/Lab/2505/Teacher1.jpg",
    "img/Lab/2505/Teacher2.jpg",
    "img/Lab/2505/Teacher3.jpg",
    "img/Lab/2505/Teacher4.jpg",
  ],
  "May 2025 (CHI, Japan)": [
    "img/Lab/2504/Pic2.jpg",
    "img/Lab/2504/Pic6.JPG",
    "img/Lab/2504/Pic1.jpg",
    "img/Lab/2504/Pic0.jpg",
    "img/Lab/2504/Pic3.jpg",
    "img/Lab/2504/Pic4.jpg",
    "img/Lab/2504/Pic5.JPG",
  ],
  "Apr 2025 (CHI XR-Phy Workshop, Japan)": [
    "img/Lab/2504/Workshop1.jpg",
    "img/Lab/2504/Workshop2.jpg",
    "img/Lab/2504/Workshop3.jpg",
    "img/Lab/2504/Workshop4.jpg",
    "img/Lab/2504/Workshop5.jpg",
  ],
  "Apr 2025 (ITRC, Seoul)": [
    "img/Lab/2504/ITRC1.jpg",
    "img/Lab/2504/ITRC2.jpg",
    "img/Lab/2504/ITRC3.jpg",
    "img/Lab/2504/ITRC4.jpg",
    "img/Lab/2504/ITRC5.jpg",
  ],
  "Mar 2025": [
    "img/Lab/2503/2503_3.jpg",
    "img/Lab/2503/2503_2.jpg",
    "img/Lab/2503/2503_1.jpg",
  ],
  "Feb 2025 (Graduation)": [
    "img/Lab/2502/Grad_1.jpeg",
    "img/Lab/2502/Grad_2.png",
    "img/Lab/2502/Grad_3.jpg",
    "img/Lab/2502/Grad_4.jpeg",
    "img/Lab/2502/Grad_5.jpg",
    "img/Lab/2502/Grad_6.jpg",
    "img/Lab/2502/Grad_7.jpg",
    "img/Lab/2502/Grad_8.jpg",
    "img/Lab/2502/Grad_9.jpg",

  ],
  "Feb 2025 (HCI Korea, Hongcheon)": [
    "img/Lab/2502/hcik1.jpg",
    "img/Lab/2502/hcik2.jpg",
    "img/Lab/2502/hcik3.jpg",
    "img/Lab/2502/hcik4.png",
    "img/Lab/2502/hcik5.jpg",
  ],
  "Dec 2024 (KSC, Yeosu)": [
    "img/Lab/2412/KCC2024_1.jpg",
    "img/Lab/2412/KCC2024_2.jpg",
    "img/Lab/2412/KCC2024_3.jpg",
  ],
  "Dec 2024 (NeurIPS, Vancouver)": [
    "img/Lab/2412/NeurIPS24_1.jpg",
    "img/Lab/2412/NeurIPS24_2.jpg",
    "img/Lab/2412/NeurIPS24_3.jpg",
    "img/Lab/2412/NeurIPS24_4.jpg",
    "img/Lab/2412/NeurIPS24_5.jpg",
  ],
  "Nov 2024 (Community Service)": [
    "img/Lab/2412/HCIT_1.jpg",
    "img/Lab/2412/HCIT_2.jpg",
    "img/Lab/2412/HCIT_3.jpg",
    "img/Lab/2412/HCIT_4.jpg",
    "img/Lab/2412/HCIT_5.jpg",
  ],
  "Oct 2024 (UbiComp, Melbourne)": [
    "img/Lab/2411/ubicomp1.jpg",
    "img/Lab/2411/ubicomp2.jpg",
    "img/Lab/2411/ubicomp3.jpg",
  ],
   "Oct 2024 (ISMAR, Seattle)": [
    "img/Lab/2411/ISMAR1.png",
    "img/Lab/2411/ISMAR3.jpeg",
    "img/Lab/2411/ISMAR2.jpeg",
  ],
  "Aug 2024 (KHC, Gyeongju)": [
    "img/Lab/2408/2408_0.jpg",
    "img/Lab/2408/2408_1.jpg",
    "img/Lab/2408/2408_2.jpg",
    "img/Lab/2408/2408_3.jpg",
  ],
  "Jul 2024": [
    "img/Lab/2407/2407_0.jpg",
    "img/Lab/2407/2407_1.jpg",
    "img/Lab/2407/2407_2.jpg",
    "img/Lab/2407/2407_3.jpg",
  ],
  "May 2024": [
    "img/Lab/2405/2405_1.jpg",
    "img/Lab/2405/2405_2.jpg",
    "img/Lab/2405/2405_3.jpg",
  ],
  "May 2024 (CHI, Hawaii)": [
    "img/Lab/2405/CHI1.jpg",
    "img/Lab/2405/CHI2.jpg",
    "img/Lab/2405/CHI3.png",
    "img/Lab/2405/CHI4.png",
    "img/Lab/2405/CHI5.jpg",
    "img/Lab/2405/CHI6.jpg",
    "img/Lab/2405/CHI7.jpg",
  ],
  "Apr 2024": [
    "img/Lab/2404/2404_2.jpg",
    "img/Lab/2404/2404_1.jpg",
    "img/Lab/2404/2404_3.jpg"
  ],
  "Feb 2024 (Graduation)": [
    "img/Lab/2402/Graduation1.JPG",
    "img/Lab/2402/Graduation2.JPG",
    "img/Lab/2402/Graduation3.JPG",
    "img/Lab/2402/Graduation4.JPG",
    "img/Lab/2402/Graduation5.JPG"
  ],
  "Dec 2023 (Lab Photo)": [
    "img/Lab/2312/2312_1.jpg",
    "img/Lab/2312/2312_2.jpg",
    "img/Lab/2312/2312_3.jpg",
    "img/Lab/2312/2312_4.jpg",
    "img/Lab/2312/2312_5.jpg",
  ],
  "Nov 2023 (KHC, Buyeo)": [
    "img/Lab/2311/KHC1.JPG",
    "img/Lab/2311/KHC2.JPG",
    "img/Lab/2311/KHC3.JPG",
    "img/Lab/2311/KHC4.JPG",
    "img/Lab/2311/KHC5.JPG",
    "img/Lab/2311/KHC6.JPG",
    "img/Lab/2311/KHC7.JPG",
    "img/Lab/2311/KHC8.JPG",
    "img/Lab/2311/KHC9.JPG",
    "img/Lab/2311/KHC10.JPG",
    "img/Lab/2311/KHC11.JPG",
    "img/Lab/2311/KHC12.JPG",
    "img/Lab/2311/KHC13.JPG"
  ],
  "Oct 2023 (UIST, San Francisco)": [
    "img/Lab/2310/UIST1.jpg",
    "img/Lab/2310/UIST4.png",
    "img/Lab/2310/UIST3.jpg",
    "img/Lab/2310/UIST6.JPG",
    "img/Lab/2310/UIST7.JPG"
  ],
  "Oct 2023 (ISMAR, Sydney)": [
    "img/Lab/2310/ISMAR2.JPG",
    "img/Lab/2310/ISMAR1.JPG",
    "img/Lab/2310/ISMAR3.JPG",
    "img/Lab/2310/ISMAR4.JPG",
    "img/Lab/2310/ISMAR5.JPG"
  ],
  "Oct 2023 (SUI, Sydney)": [
    "img/Lab/2310/SUI1.jpeg",
    "img/Lab/2310/SUI2.jpeg"
  ],
  "Aug 2023 (1Million Visit)": [
    "img/Lab/2308/1Mil.JPG",
    "img/Lab/2308/1Mil_1.jpg",
    "img/Lab/2308/1Mil_2.jpg"
  ],
  "Jul 2023 (WHC, Netherlands)": [
    "img/Lab/2307/WHC3.JPG",
    "img/Lab/2308/1Mil_1.jpg",
    "img/Lab/2308/1Mil_2.jpg"
  ],
  "Jun 2023 (1Million Visit)": [
    "img/Lab/2306/Visit2.jpeg",
    "img/Lab/2306/Visit1.jpeg"
  ],
  "May 2023 (Teacher's Day)": [
    "img/Lab/2305/230514_1.jpg",
    "img/Lab/2305/230522.jpg"
  ],
  "Mar 2023": [
    "img/Lab/2303/230301.png",
    "img/Lab/2303img_0694.jpg"
  ],
  "Feb 2023": [
    "img/Lab/2302_1/G1.png",
    "img/Lab/2302_1/Graduate4.jpg",
    "img/Lab/2302_1/Graduate8.jpg"
  ],
  "Feb 2023 (HCI Korea)": [
    "img/Lab/2302/HCIKorea2023.png",
    "img/Lab/2302/HCIK_23_2.jpeg",
    "img/Lab/2302/HCIK_23_9.jpeg"
  ],
  "Dec 2022": [
    "img/Lab/2212/221209_Lab_Dinner.jpg",
    "img/Lab/2303img_0694.jpg"
  ],
  "Aug 2022": [
    "img/Lab/2208/image1.jpg",
    "img/Lab/2208/image2.jpg",
    "img/Lab/2208/image3.jpg",
    "img/Lab/2208/image4.jpg",
    "img/Lab/2208/image5.jpg"
  ],
  "Jun 2022": [
    "img/Lab/220624_Meeting.jpg"
  ],
  "May 2022": [
    "img/Lab/2205/2205_7.jpg",
    "img/Lab/2205/2205_5.jpg"
  ],
  "Apr 2022": [
    "img/Lab/220429_Lab Meeting.jpg",
    "img/Lab/220429_Lunch.jpg"
  ],
  "Dec 2021": [
    "img/Lab/211201_Group.jpg"
  ]
}