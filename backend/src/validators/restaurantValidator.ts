import * as z from 'zod';

export const restaurantSchema = z.object({
    restaurant_name : z.string().trim().min(1),
    address : z.string().min(4),
    contact : z.string().min(10)
});


export const updateRestaurantSchema = restaurantSchema
    .partial()
    .transform((data) => {
        return Object.fromEntries(
            Object.entries(data).filter(([_, value]) => value !== undefined)
        );
    });

export const paginationSchema = z.object({
    page : z.coerce.number().int().min(1),
    limit: z.coerce.number().int().min(1),
    query : z.string().trim().min(1).optional()
})