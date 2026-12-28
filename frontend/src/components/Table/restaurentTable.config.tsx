import type { TableColumn } from "../../types";
import type { RestaurantHandlers } from "../../types";
import styles from './restaurantTable.module.css';
import editIcon from "../../assets/edit-icon.svg";
import deleteIcon from '../../assets/delete.svg';
import { type Restaurant } from "../../types/restaurantType";

const formatAddress = (restaurant: Restaurant): string => {
    if (!restaurant.address) return "—";
    const { street, city, state, postalCode, country } = restaurant.address;
    return [street, city, state, postalCode, country].filter(Boolean).join(", ");
};

const formatContacts = (restaurant: Restaurant): string => {
    if (!restaurant.contacts || restaurant.contacts.length === 0) return "—";
    const sorted = [...restaurant.contacts].sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary));
    return sorted.map((c) => `${c.contactValue} (${c.contactType})`).join(", ");
};

export const restaurentColumns = ({ onEdit, onDelete }: RestaurantHandlers): TableColumn<Restaurant>[] => [
    {
        header: "Name",
        cell: (restaurant) => restaurant.restaurantName
    },
    {
        header: "Address",
        cell: formatAddress
    },
    {
        header: "Contact",
        cell: formatContacts
    },
    {
        header: "Actions",
        cell: (restaurant) => (
            <div className={styles.actions}>
                <button className={styles.editButton} onClick={() => onEdit(restaurant)}>
                    <span>
                        <img src={editIcon} alt="edit" />
                    </span>
                </button>

                <button className={styles.deleteButton} onClick={() => onDelete(restaurant)}>
                    <span>
                        <img src={deleteIcon} alt="delete" />
                    </span>
                </button>
            </div>
        )
    }
];
