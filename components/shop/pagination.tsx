'use client'
import './Pagination.scss';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

const Pagination: React.FC<{
    currentPage: number;
    totalPages: number;
}> = ({ currentPage, totalPages }) => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const handlePageChange = (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", newPage.toString());
        router.push(`${pathname}?${params.toString()}`);
    };
    console.log("Rendering Pagination: ");
    const getVisiblePages = () => {
        if (totalPages <= 3) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }   
        if (currentPage === 1) return [1, 2, 3];
        if (currentPage === totalPages) return [totalPages - 2, totalPages - 1, totalPages];
        return [currentPage - 1, currentPage, currentPage + 1];
    }
    const visiblePages = getVisiblePages();
    return (
        <div className="pagination">    
            <button
                className="arrow"
                onClick={() => handlePageChange(currentPage - 1)}       
                disabled={currentPage === 1}
            >
                ‹
            </button>       
            {visiblePages.map(page => (
                <button
                    key={page}  
                    className={`page-btn ${page === currentPage ? "active" : ""}`}
                    onClick={() => handlePageChange(page)}
                >
                    {page}  
                </button>   
            ))}
            <button
                className="arrow"       
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
            >       

                ›

            </button>
        </div>
    );
}
export default Pagination ;