import { useState } from "react";
import style from "./AddRestaurantForm.module.css";
import type { EditRestaurantProp } from "../../types/restaurantType";
import type { AddressInput, ContactInput, RestaurantInput } from "../../types/apiTypes";
import { useUpdateHook } from "../../hooks/useUpdateHook";
import { restaurantSchema } from "../../validators/restaurantSchema";
import RestaurantFormFields, { extractRestaurantFormErrors } from "./RestaurantFormFields";

const EditRestaurantForm = ({ restaurant, onClose, syncUpdate }: EditRestaurantProp) => {
    const [formData, setFormData] = useState<RestaurantInput>({
        restaurant_name: restaurant.restaurantName,
        address: {
            street: restaurant.address?.street ?? "",
            city: restaurant.address?.city ?? "",
            state: restaurant.address?.state ?? "",
            postal_code: restaurant.address?.postalCode ?? "",
            country: restaurant.address?.country ?? "",
        },
        contacts:
            restaurant.contacts && restaurant.contacts.length > 0
                ? restaurant.contacts.map((c) => ({
                      contact_type: c.contactType,
                      contact_value: c.contactValue,
                      is_primary: c.isPrimary,
                  }))
                : [{ contact_type: "phone", contact_value: "", is_primary: true }],
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const { updateRestaurant, error: apiError, loading } = useUpdateHook();

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        const result = restaurantSchema.safeParse(formData);
        if (!result.success) {
            setErrors(extractRestaurantFormErrors(result.error.issues));
            return;
        }

        setErrors({});
        const response = await updateRestaurant({ id: restaurant.id, data: formData });
        if (!response) return;

        const updatedRestaurantData = response.data ?? {
            ...restaurant,
            restaurantName: formData.restaurant_name,
            address: {
                id: restaurant.address?.id ?? "",
                street: formData.address.street,
                city: formData.address.city,
                state: formData.address.state,
                postalCode: formData.address.postal_code,
                country: formData.address.country,
            },
            contacts: formData.contacts.map((c, idx) => ({
                id: restaurant.contacts[idx]?.id ?? String(idx),
                contactType: c.contact_type,
                contactValue: c.contact_value,
                isPrimary: Boolean(c.is_primary),
            })),
        };

        syncUpdate(updatedRestaurantData);
        onClose();
    };

    const handleChangeAddress = (field: keyof AddressInput, value: string) => {
        setFormData((prev) => ({
            ...prev,
            address: { ...prev.address, [field]: value },
        }));
    };

    const handleChangeContact = (index: number, field: keyof ContactInput, value: string | boolean) => {
        setFormData((prev) => ({
            ...prev,
            contacts: prev.contacts.map((c, i) => (i === index ? { ...c, [field]: value } : c)),
        }));
    };

    const handleAddContact = () => {
        setFormData((prev) => ({
            ...prev,
            contacts: [...prev.contacts, { contact_type: "phone", contact_value: "", is_primary: false }],
        }));
    };

    const handleRemoveContact = (index: number) => {
        setFormData((prev) => ({
            ...prev,
            contacts: prev.contacts.filter((_, i) => i !== index),
        }));
    };

    return (
        <form onSubmit={handleSubmit} noValidate className={style.form}>
            <RestaurantFormFields
                title="Edit Restaurant"
                formData={formData}
                errors={errors}
                onChangeName={(value) => setFormData((prev) => ({ ...prev, restaurant_name: value }))}
                onChangeAddress={handleChangeAddress}
                onChangeContact={handleChangeContact}
                onAddContact={handleAddContact}
                onRemoveContact={handleRemoveContact}
            />
            {apiError && <span className={style.error}>{apiError}</span>}
            <div className={style.form_button}>
                <button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Submit"}
                </button>
            </div>
        </form>
    );
};

export default EditRestaurantForm;
