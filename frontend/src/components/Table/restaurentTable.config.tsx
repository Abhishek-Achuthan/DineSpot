import type { TableColumn } from "../../types";
import type { RestaurantHandlers } from "../../types";
import styles from './restaurantTable.module.css';
import editIcon from "../../assets/edit-icon.svg";
import deleteIcon from '../../assets/delete.svg';
import { type  Restaurant } from "../../types/restaurantType";


export const restaurentColumns = ({ onEdit, onDelete }: RestaurantHandlers): TableColumn<Restaurant>[] => [
    {
        header: "Name",
        cell: (restaurant) => restaurant.restaurantName
    },
    {
        header: "Address",
        cell: (restaurant) => restaurant.address
    },
    {
        header: "Contact",
        cell: (restaurant) => restaurant.contact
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