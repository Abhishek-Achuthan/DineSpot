export type PaginatedResult<T> = {
    data:T[];
    total:number;
    currentPage :number;
    limit:number;
    totalPages:number;
}
