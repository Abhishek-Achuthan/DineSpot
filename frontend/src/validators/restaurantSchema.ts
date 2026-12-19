import { z } from "zod";

export const restaurantSchema = z.object({
    restaurant_name: z.string().min(2, "Name must be at least 2 characters"),
    address: z.string().min(5, "Address must be at least 5 characters"),
    contact: z.string().regex(/^\d{7,15}$/, "Contact must be 7–15 digits"),
});

export type RestaurantFormData = z.infer<typeof restaurantSchema>;
