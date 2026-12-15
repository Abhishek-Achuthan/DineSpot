import type { ReactNode } from "react";
import { type  Restaurant } from "./restaurantType";


//Table types

export type Restaurent = {
    name : string;
    address : string;
    contact_info : string;
}


export type TableColumn<T> = {
    header:string;
    cell:(row: T)=> ReactNode;
};

export type TableProps<T> = {
    columns : TableColumn<T>[];
    data : T [];
}

export type RestaurantHandlers = {
    onEdit: (restaurant: Restaurent) => void;
    onDelete: (restaurant: Restaurent) => void;
};

//Modal types

type ModalPosition = 'center' | 'right' | 'left'

export interface ModalProps {
    isOpen:boolean;
    onClose:()=> void;
    children:ReactNode;
    position?:ModalPosition
}
