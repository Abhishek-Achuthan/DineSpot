import type { ReactNode } from "react";
import { type  Restaurant } from "./restaurantType";


//Table types

export type TableColumn<T> = {
    header:string;
    cell:(row: T)=> ReactNode;
};

export type TableProps<T> = {
    columns : TableColumn<T>[];
    data : T [];
}

export type RestaurantHandlers = {
    onEdit: (restaurant: Restaurant) => void;
    onDelete: (restaurant:Restaurant) => void;
};

//Modal types

type ModalPosition = 'center' | 'right' | 'left'

export interface ModalProps {
    isOpen:boolean;
    onClose:()=> void;
    children:ReactNode;
    position?:ModalPosition
}

//pagaintion props

export interface PaginationProps {
    total:number;
    currentPage:number;
    limit:number;
    totalPages:number;
    onPageChange :(page:number) => void
}
