import type { Restaurent, TableColumn } from "../../types";
import type { RestaurantHandlers } from "../../types";
import styles from './restaurantTable.module.css';
import editIcon from "../../assets/edit-icon.svg";
import deleteIcon from '../../assets/delete.svg';

export const restaurentColumns = ({ onEdit, onDelete }: RestaurantHandlers): TableColumn<Restaurent>[] => [
    {
        header: "Name",
        cell: (restaurent) => restaurent.name
    },
    {
        header: "Address",
        cell: (restaurent) => restaurent.address
    },
    {
        header: "Contact",
        cell: (restaurent) => restaurent.contact_info
    },
    {
        header: "Actions",
        cell: (restaurent) => (
            <div className={styles.actions}>
                <button className={styles.editButton} onClick={() => onEdit(restaurent)}>
                    <span>
                        <img src={editIcon} alt="edit" />
                    </span>
                </button>

                <button className={styles.deleteButton} onClick={() => onDelete(restaurent)}>
                    <span>
                        <img src={deleteIcon} alt="delete" />
                    </span>
                </button>
            </div>
        )
    }
];