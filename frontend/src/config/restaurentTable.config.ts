import type { Restaurent,TableColumn } from "../types";

export const restaurentColumns: TableColumn<Restaurent>[] = [
    {
        header:"Name",
        cell:(restaurent)=> restaurent.name
    },
    {
        header:"Address",
        cell:(restaurent)=> restaurent.address
    },
    {
        header:"Contact",
        cell:(restaurent)=> restaurent.contact_info
    }
];