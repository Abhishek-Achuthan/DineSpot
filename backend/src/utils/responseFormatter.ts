import type { Response } from "express";
import type { ApiResponse } from "../types/types.js";

export function responseFormatter<T>(res:Response,statusCode:number,
    message:string,data?:T
) {
    const response : ApiResponse<T> = {
        success : true,
        message,
        statusCode,
        ...(data !== undefined && {data}) 
    }

    return res.status(statusCode).json(response)
}