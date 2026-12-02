import arrowLeft from '../../assets/arrow-left.svg'
import styles from './Pagination.module.css'

export const Pagination = ({ pages, currentPage, setCurrentPage }) => {
    const getPages = () => {
        if (pages <= 10) {
            return Array.from({ length: pages }, (_, index) => index + 1)
        }

        if (currentPage <= 5) {
            return [
                1, 2, 3, 4, 5, 6, 7, 8,
                '...',
                pages
            ]
        }

        if (currentPage >= pages - 4) {
            return [
                1,
                '...',
                pages - 7,
                pages - 6,
                pages - 5,
                pages - 4,
                pages - 3,
                pages - 2,
                pages - 1,
                pages
            ]
        }

        return [
            1,
            '...',
            currentPage - 2,
            currentPage - 1,
            currentPage,
            currentPage + 1,
            currentPage + 2,
            '...',
            pages
        ]
    }

    const visiblePages = getPages()

    const handlePageClick = (page) => {
        if (page === '...') {
            return
        }

        setCurrentPage(page)
    }

    const handlePageNext = () => {
        if (currentPage < pages) {
            setCurrentPage(currentPage + 1)
        }
    }

    const handlePagePrev = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1)
        }
    }

    return (
        <div className={styles.pagination}>
            <button onClick={handlePagePrev}
                disabled={currentPage === 1}
                className={styles.pageArrow}>
                <img src={arrowLeft} alt='Arrow Left' />
            </button>

            <div className={styles.pageList}>
                {visiblePages.map((page, index) => {

                    if (page === '...') {
                        return (
                            <span
                                key={`dots-${index}`}
                                className={styles.dots}
                            >
                                ...
                            </span>
                        )
                    }

                    return (
                        <button
                            key={`page-${index}`}
                            onClick={() => handlePageClick(page)}
                            className={styles.pageNumber}
                            disabled={currentPage === page}
                            style={{
                                background: currentPage === page ? '#6A0BFF' : 'transparent',
                                color: currentPage === page ? 'white' : '#474747'
                            }}
                        >
                            {page}
                        </button>
                    )
                })}
            </div>


            <button onClick={handlePageNext}
                disabled={currentPage === pages}
                className={styles.pageArrow}>
                <img style={{ transform: 'rotate(180deg)' }}
                    src={arrowLeft} alt='Arrow Right' />
            </button>
        </div>
    )
}