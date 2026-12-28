import { useState } from "react";
import style from "./AddRestaurantForm.module.css";
import { useCreateHook } from "../../hooks/useCreateHook";
import type { AddRestaurantProp } from "../../types/restaurantType";
import type { AddressInput, ContactInput, RestaurantInput } from "../../types/apiTypes";
import { restaurantSchema } from "../../validators/restaurantSchema";
import RestaurantFormFields, { extractRestaurantFormErrors } from "./RestaurantFormFields";

const AddRestaurantForm = (props: AddRestaurantProp) => {
    const [formData, setFormData] = useState<RestaurantInput>({
        restaurant_name: "",
        address: {
            street: "",
            city: "",
            state: "",
            postal_code: "",
            country: "",
        },
        contacts: [{ contact_type: "phone", contact_value: "", is_primary: true }],
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const { createRestaurant, error: apiError, loading } = useCreateHook();

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        const result = restaurantSchema.safeParse(formData);
        if (!result.success) {
            setErrors(extractRestaurantFormErrors(result.error.issues));
            return;
        }

        setErrors({});
        const response = await createRestaurant(formData);
        if (!response) return;
        if (response.data) {
            props.onAdd();
            props.onClose();
        }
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
                title="Add Restaurant"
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

export default AddRestaurantForm;
