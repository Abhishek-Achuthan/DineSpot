import { z } from "zod";

export const addressSchema = z.object({
    street: z.string().trim().min(2, "Street must be at least 2 characters"),
    city: z.string().trim().min(2, "City must be at least 2 characters"),
    state: z.string().trim().min(2, "State must be at least 2 characters"),
    postal_code: z.string().trim().min(3, "Postal code must be at least 3 characters"),
    country: z.string().trim().min(2, "Country must be at least 2 characters"),
});

export const contactSchema = z
    .object({
        contact_type: z.enum(["phone", "email"]),
        contact_value: z.string().trim().min(1, "Contact value is required"),
        is_primary: z.boolean().optional(),
    })
    .superRefine((val, ctx) => {
        if (val.contact_type === "phone" && !/^\d{7,15}$/.test(val.contact_value)) {
            ctx.addIssue({
                code: "custom",
                path: ["contact_value"],
                message: "Phone number must be 7–15 digits",
            });
        }
        if (val.contact_type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.contact_value)) {
            ctx.addIssue({
                code: "custom",
                path: ["contact_value"],
                message: "Invalid email address",
            });
        }
    });

export const restaurantSchema = z.object({
    restaurant_name: z.string().trim().min(2, "Name must be at least 2 characters"),
    address: addressSchema,
    contacts: z.array(contactSchema).min(1, "At least one contact is required"),
});

export type RestaurantFormData = z.infer<typeof restaurantSchema>;
