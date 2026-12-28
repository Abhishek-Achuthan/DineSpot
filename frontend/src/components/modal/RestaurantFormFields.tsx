import type { AddressInput, ContactInput, RestaurantInput } from "../../types/apiTypes";
import type { ContactType } from "../../types/restaurantType";
import style from "./AddRestaurantForm.module.css";

interface RestaurantFormFieldsProps {
    title: string;
    formData: RestaurantInput;
    errors: Record<string, string>;
    onChangeName: (value: string) => void;
    onChangeAddress: (field: keyof AddressInput, value: string) => void;
    onChangeContact: (index: number, field: keyof ContactInput, value: string | boolean) => void;
    onAddContact: () => void;
    onRemoveContact: (index: number) => void;
}

export const extractRestaurantFormErrors = (issues: { path: PropertyKey[]; message: string }[]): Record<string, string> => {
    const fieldErrors: Record<string, string> = {};
    for (const issue of issues) {
        const key = issue.path.map(String).join(".");
        if (!fieldErrors[key]) {
            fieldErrors[key] = issue.message;
        }
    }
    return fieldErrors;
};

const RestaurantFormFields = ({
    title,
    formData,
    errors,
    onChangeName,
    onChangeAddress,
    onChangeContact,
    onAddContact,
    onRemoveContact,
}: RestaurantFormFieldsProps) => {
    return (
        <>
            <div className={style.form_group}>
                <h1>{title}</h1>
                <label htmlFor="restaurant-name">Name</label>
                <input
                    id="restaurant-name"
                    type="text"
                    value={formData.restaurant_name}
                    onChange={(e) => onChangeName(e.target.value)}
                    placeholder="Enter restaurant name"
                    name="restaurant_name"
                />
                {errors.restaurant_name && <span className={style.error}>{errors.restaurant_name}</span>}
            </div>

            <div className={style.form_group}>
                <label htmlFor="restaurant-street">Street</label>
                <input
                    id="restaurant-street"
                    type="text"
                    value={formData.address.street}
                    onChange={(e) => onChangeAddress("street", e.target.value)}
                    placeholder="Enter street address"
                    name="street"
                />
                {errors["address.street"] && <span className={style.error}>{errors["address.street"]}</span>}
            </div>

            <div className={style.form_row}>
                <div className={style.form_group}>
                    <label htmlFor="restaurant-city">City</label>
                    <input
                        id="restaurant-city"
                        type="text"
                        value={formData.address.city}
                        onChange={(e) => onChangeAddress("city", e.target.value)}
                        placeholder="Enter city"
                        name="city"
                    />
                    {errors["address.city"] && <span className={style.error}>{errors["address.city"]}</span>}
                </div>

                <div className={style.form_group}>
                    <label htmlFor="restaurant-state">State</label>
                    <input
                        id="restaurant-state"
                        type="text"
                        value={formData.address.state}
                        onChange={(e) => onChangeAddress("state", e.target.value)}
                        placeholder="Enter state"
                        name="state"
                    />
                    {errors["address.state"] && <span className={style.error}>{errors["address.state"]}</span>}
                </div>
            </div>

            <div className={style.form_row}>
                <div className={style.form_group}>
                    <label htmlFor="restaurant-postal-code">Postal Code</label>
                    <input
                        id="restaurant-postal-code"
                        type="text"
                        value={formData.address.postal_code}
                        onChange={(e) => onChangeAddress("postal_code", e.target.value)}
                        placeholder="Enter postal code"
                        name="postal_code"
                    />
                    {errors["address.postal_code"] && <span className={style.error}>{errors["address.postal_code"]}</span>}
                </div>

                <div className={style.form_group}>
                    <label htmlFor="restaurant-country">Country</label>
                    <input
                        id="restaurant-country"
                        type="text"
                        value={formData.address.country}
                        onChange={(e) => onChangeAddress("country", e.target.value)}
                        placeholder="Enter country"
                        name="country"
                    />
                    {errors["address.country"] && <span className={style.error}>{errors["address.country"]}</span>}
                </div>
            </div>

            <div className={style.form_group}>
                <label>Contacts</label>
                {formData.contacts.map((contact, index) => (
                    <div key={index} className={style.contact_row}>
                        <select
                            className={style.contact_select}
                            value={contact.contact_type}
                            onChange={(e) => onChangeContact(index, "contact_type", e.target.value as ContactType)}
                            aria-label={`Contact ${index + 1} type`}
                        >
                            <option value="phone">Phone</option>
                            <option value="email">Email</option>
                        </select>
                        <input
                            className={style.contact_input}
                            type={contact.contact_type === "email" ? "email" : "tel"}
                            value={contact.contact_value}
                            onChange={(e) => onChangeContact(index, "contact_value", e.target.value)}
                            placeholder={contact.contact_type === "email" ? "Enter email" : "Enter phone number"}
                        />
                        <label className={style.primary_label}>
                            <input
                                type="checkbox"
                                checked={Boolean(contact.is_primary)}
                                onChange={(e) => onChangeContact(index, "is_primary", e.target.checked)}
                            />
                            Primary
                        </label>
                        {formData.contacts.length > 1 && (
                            <button
                                type="button"
                                className={style.remove_button}
                                onClick={() => onRemoveContact(index)}
                            >
                                Remove
                            </button>
                        )}
                    </div>
                ))}
                {errors["contacts"] && <span className={style.error}>{errors["contacts"]}</span>}
                {formData.contacts.map((_, index) =>
                    errors[`contacts.${index}.contact_value`] ? (
                        <span key={`err-${index}`} className={style.error}>
                            {errors[`contacts.${index}.contact_value`]}
                        </span>
                    ) : null
                )}
                <button type="button" className={style.secondary_button} onClick={onAddContact}>
                    + Add Contact
                </button>
            </div>
        </>
    );
};

export default RestaurantFormFields;
