export type Restaurant = {
    restaurantName :string;
    address : string;
    contact : string;
    id:string;
    createdAt:string;
    updatedAt:string;
}

export type EditRestaurantProp = {
    restaurant:Restaurant;
    onClose:()=>void;
    syncUpdate:(updateRestaurant:Restaurant)=>void;
}

export type DeleteRestaurantProp = {
    deleteId:string;
    removeRestaurant:(id:string)=>void
    onClose:()=>void;
}

export type AddRestaurantProp = {
    onClose:()=>void;
    onAdd:(restaurant:Restaurant)=>void;
}
