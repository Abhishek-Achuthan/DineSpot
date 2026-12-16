import type { PaginationProps } from '../../types'

const Pagination = (props: PaginationProps) => {


  function showPages(): { start: number, end: number } {
    let showable = 3;
    let totalPages = props.totalPages;
    let maximumStart = Math.max(1,totalPages-showable+1);
    let start = Math.max(1,Math.min(maximumStart,props.currentPage-1));
    let end = Math.min(start + showable - 1, totalPages);
    if (totalPages < showable) return { start, end: totalPages };
    return {start,end}
  }


  return (
    <div >

    </div>
  )
}

export default Pagination