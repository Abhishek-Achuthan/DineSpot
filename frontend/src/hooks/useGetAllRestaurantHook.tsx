import { useEffect, useState } from "react";
import type { PaginationInput } from "../types/apiTypes";
import { RestaurantService } from "../services/RestaurantService.ts";
import { AxiosError } from "axios";
import type { Restaurant } from "../types/restaurantType.ts";

export function useGetAllRestaurantHook(input: PaginationInput) {
    const { page, limit, query } = input;
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [refreshKey,setRefreshKey] = useState(0);
    const [loading, setLoading] = useState(true);
    const [paginationData, setPaginationData] = useState({
        page,
        totalPages: 0,
        total: 0,
        limit
    })
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                setLoading(true);
                setError('')
                const response = await RestaurantService.getAllRestaurant(input);
                if(response.data) {
                    setRestaurants(response.data.data);
                    setPaginationData({
                        total:response.data.total,
                        page:response.data.currentPage,
                        totalPages:response.data.totalPages,
                        limit:response.data.limit
                    })
                }else {
                    setRestaurants([]);
                }
            } catch (error) {
                if (error instanceof AxiosError) {
                    setError(error.message)
                }else if(error instanceof Error) {
                    setError(error.message)
                }
            } finally {
                setLoading(false);
            }
        }
        fetchRestaurants();
    }, [page, limit, query,refreshKey]);

    function removeRestaurant(id:string) {
        setRestaurants(prev => prev.filter(restaurant => restaurant.id !== id))
    }

    function updateRestaurantInList(updateRestaurant:Restaurant) {
        setRestaurants((prev) => 
            prev.map((restaurant) =>
                 restaurant.id === updateRestaurant.id ? updateRestaurant :restaurant));
    }

    function refreshRestaurant() {
        setRefreshKey(prev => prev+1);
    }

    return { restaurants,removeRestaurant,updateRestaurantInList,paginationData, error,refreshRestaurant, loading};
}