import type { PaginationProps } from '../../types'
import style from './Pagination.module.css'
import angleLeft from '../../assets/angle-left.svg';
import angleRight from '../../assets/angle-right.svg'

const Pagination = (props: PaginationProps) => {

  if (props.total === 0) {
    return null;
  }

  function showableBoxes(): { start: number, end: number } {

    let showable = 3;

    let totalPages = props.totalPages > 0 ? props.totalPages : 1;

    let maximumStart = Math.max(1, totalPages - showable + 1);

    let start = Math.max(1, Math.min(maximumStart, props.currentPage - 1));

    let end = Math.min(start + showable - 1, totalPages);

    if (totalPages < showable) return { start, end: totalPages };

    return { start, end }
  }

  const nextPage = () => {
    let currentPage: number = props.currentPage;

    if (currentPage >= props.totalPages) {
      return;
    }

    props.onPageChange(currentPage + 1);
  }

  const previousPage = () => {
    let currentPage: number = props.currentPage;

    if (currentPage <= 1) {
      return;
    }

    props.onPageChange(currentPage - 1);
  }

  const pages: number[] = [];

  let boxCalculation = showableBoxes();

  for (let i = boxCalculation.start; i <= boxCalculation.end; i++) {
    pages.push(i);
  }


  return (
    <div className={style.pagination_container}>
      <div className={style.pagination}>
        <button
          className={style.pagination_actions}
          onClick={previousPage}
          disabled={props.currentPage === 1}
        >
          <span
            className={style.img}
          >
            <img
              src={angleLeft}
              alt="angle-left-chevron"
            />
          </span>
        </button>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => props.onPageChange(page)}
            className={
              `${style.pagination_boxes} ${props.currentPage === page ? style.active:''}`
            }
          >
            {page}
          </button>
        ))}
        <button
          className={style.pagination_actions}
          onClick={nextPage}
          disabled={props.currentPage === props.totalPages}
        >
          <span
            className={style.img}
          >
            <img
              src={angleRight}
              alt="angle-right-chevron"
            />
          </span>
        </button>
      </div>
    </div>
  )
}

export default Pagination