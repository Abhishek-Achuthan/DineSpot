import Table from '../Table/Table'
import { restaurentColumns } from '../Table/restaurentTable.config'
import { useGetAllRestaurantHook } from '../../hooks/useGetAllRestaurantHook'
import type { Restaurant } from '../../types/restaurantType'
import { useState } from 'react'
import Pagination from '../pagination/Pagination'
import Modal from "../modal/Modal";
import EditRestaurantForm from "../modal/EditRestaurant";
import DeleteConfirmation from '../modal/DeleteConfirmation'

const Dashboard = () => {
    const [page, SetPage] = useState<number>(1);
    const { restaurants, removeRestaurant, paginationData, updateRestaurantInList } = useGetAllRestaurantHook({ page, limit: 2 });
    const [editIsOpen, setEditIsOpen] = useState(false);
    const [deleteIsOpen, setDeleteIsOpen] = useState(false);
    const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
    const [restaurantId, setRestaurantId] = useState<string | null>(null);

    async function handleDelete(restaurant: Restaurant) {
        let deleteId = restaurant.id;
        setRestaurantId(deleteId);
        setDeleteIsOpen(true);
    }


    function handleUpdate(restaurant: Restaurant) {
        setSelectedRestaurant(restaurant)
        setEditIsOpen(true);
    }

    return (
        <>
            <Table
                columns={restaurentColumns({ onDelete: handleDelete, onEdit: handleUpdate })}
                data={restaurants}
            />
            <Modal isOpen={editIsOpen}
                onClose={() => setEditIsOpen(false)}
            >
                {selectedRestaurant &&
                    <EditRestaurantForm
                        restaurant={selectedRestaurant}
                        onClose={() => setEditIsOpen(false)}
                        syncUpdate={updateRestaurantInList} />}
            </Modal>

            <Modal
                isOpen={deleteIsOpen}
                onClose={() => setDeleteIsOpen(false)}
            >
                {restaurantId &&
                    <DeleteConfirmation
                        onClose={() => setDeleteIsOpen(false)}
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