import Table from '../Table/Table'
import { restaurentColumns } from '../Table/restaurentTable.config'
import { useGetAllRestaurantHook } from '../../hooks/useGetAllRestaurantHook'
import type { Restaurant } from '../../types/restaurantType'
import { useState } from 'react'
import Pagination from '../pagination/Pagination'
import Modal from "../modal/Modal";
import EditRestaurantForm from "../modal/EditRestaurant";
import DeleteConfirmation from '../modal/DeleteConfirmation'
import AddRestaurantForm from '../modal/AddRestaurantForm'

const Dashboard = () => {
    const [page, SetPage] = useState<number>(1);
    const { restaurants, removeRestaurant, paginationData, updateRestaurantInList } = useGetAllRestaurantHook({ page, limit: 2 });
    const [modalValues, setModalValues] = useState({
        add: false,
        edit: false,
        delete: false,
    });

    const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
    const [restaurantId, setRestaurantId] = useState<string | null>(null);


    async function handleDelete(restaurant: Restaurant) {
        let deleteId = restaurant.id;
        setRestaurantId(deleteId);
        setModalValues((prev) => ({ ...prev, delete: true }))
    }


    function handleUpdate(restaurant: Restaurant) {
        setSelectedRestaurant(restaurant)
        setModalValues((prev) => ({ ...prev, edit: true }))
    }

    return (
        <>
            <button onClick={()=>setModalValues((prev)=> ({...prev,add:true}))}>Add Restaurant</button>

            <Modal
                isOpen={modalValues.add}
                onClose={() => setModalValues((prev) => ({ ...prev, add: false }))}>
                <AddRestaurantForm onClose={() => setModalValues((prev) => ({ ...prev, add: false }))} />
            </Modal>

            <Table
                columns={restaurentColumns({ onDelete: handleDelete, onEdit: handleUpdate })}
                data={restaurants}
            />

            <Modal isOpen={modalValues.edit}
                onClose={() => setModalValues((prev) => ({ ...prev, edit: false }))}
            >
                {selectedRestaurant &&
                    <EditRestaurantForm
                        restaurant={selectedRestaurant}
                        onClose={() => setModalValues((prev) => ({ ...prev, edit: false }))}
                        syncUpdate={updateRestaurantInList} />}
            </Modal>

            <Modal
                isOpen={modalValues.delete}
                onClose={() => setModalValues((prev) => ({ ...prev, delete: false }))}
            >
                {restaurantId &&
                    <DeleteConfirmation
                        onClose={() => setModalValues((prev) => ({ ...prev, delete: false }))}
                        deleteId={restaurantId}
                        removeRestaurant={() => removeRestaurant(restaurantId)} />}
            </Modal>

            <Pagination
                currentPage={paginationData.page}
                limit={1} total={paginationData.total}
                totalPages={paginationData.totalPages}
                onPageChange={SetPage} />
        </>
    )
}

export default Dashboard