export type PaginatedResult<T> = {
    data:T[];
    total:number;
    currentPage :number;
    limit:number;
    totalPages:number;
}


export type ApiResponse<T> ={
    success : boolean,
    message?: string | null,
    statusCode : number;
    data?: T
}