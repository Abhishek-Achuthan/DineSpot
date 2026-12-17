import type { DeleteRestaurantProp } from '../../types/restaurantType';
import { useDeleteHook } from '../../hooks/useDeleteHook';
import style from './DeleteConfirmation.module.css';
import deleteIcon from '/delete_icon.svg';


const DeleteConfirmation = (deletProps:DeleteRestaurantProp) => {

    const {deleteRestaurant} = useDeleteHook();
    
    async function handleDelete () {
        await deleteRestaurant(deletProps.deleteId);
        deletProps.removeRestaurant(deletProps.deleteId);
        deletProps.onClose();
    }

    return (
        <div className={style.container}>
            <div className={style.content}>
                <div className={style.modal_header}>
                    <span>
                        <img src={deleteIcon} alt="deleteIcon" />
                    </span>
                    <h1>Are you sure?</h1>
                </div>
                <div className={style.modal_dialogue}>
                    <p>Do you really want to delete this Restaurant? This
                        Process cannot be undone.
                    </p>
                </div>
                <div className={style.modal_actions}>
                    <button className={style.cancel} onClick={deletProps.onClose}>Cancel</button>
                    <button className={style.delete} onClick={handleDelete}> Delete</button>
                </div>
            </div>
        </div>
    )
}

export default DeleteConfirmation