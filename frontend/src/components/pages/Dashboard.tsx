import Table from '../Table/Table'
import { restaurentColumns } from '../Table/restaurentTable.config'
import { useGetAllRestaurantHook } from '../../hooks/useGetAllRestaurantHook'
import type { Restaurant } from '../../types/restaurantType'
import { useState } from 'react'
import style from './Dashboard.module.css';
import Pagination from '../pagination/Pagination';
import Modal from "../modal/Modal";
import EditRestaurantForm from "../modal/EditRestaurant";
import DeleteConfirmation from '../modal/DeleteConfirmation'
import AddRestaurantForm from '../modal/AddRestaurantForm'
import search from '/search.svg'
import useDebounceHook from '../../hooks/useDebounceHook'
import EmptyState from '../EmptyState/EmptyState'

const Dashboard = () => {

    const paginationLimit = 5
    const [page, SetPage] = useState<number>(1);
    const debouncedSearch = useDebounceHook(500);
    const [query, setQuery] = useState<string>('');
    const [searchInput, setSearchInput] = useState<string>('');
    const [restaurantId, setRestaurantId] = useState<string | null>(null);
    const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
    const { restaurants, removeRestaurant, paginationData, updateRestaurantInList, refreshRestaurant, loading } =
        useGetAllRestaurantHook({ page, limit: paginationLimit, query });
    const [modalValues, setModalValues] = useState({
        add: false,
        edit: false,
        delete: false,
    });


    async function handleDelete(restaurant: Restaurant) {
        let deleteId = restaurant.id;
        setRestaurantId(deleteId);
        setModalValues((prev) => ({ ...prev, delete: true }))
    }


    function handleUpdate(restaurant: Restaurant) {
        setSelectedRestaurant(restaurant)
        setModalValues((prev) => ({ ...prev, edit: true }))
    }

    function searchRestaurant(value: string) {
        setQuery(value);
    }

    return (
        <div className={style.dashboard_container}>
            <div className={style.container}>
                <div className={style.toolbar}>
                    <div className={style.search_container}>
                        <span className={style.search_icon}>
                            <img src={search} alt="search-icon" />
                        </span>
                        <input
                            type="text"
                            placeholder='Search restaurants...'
                            onChange={(e) => {
                                setSearchInput(e.target.value)
                                debouncedSearch(searchRestaurant, e.target.value)
                            }}
                            value={searchInput}
                        />
                    </div>
                    <button
                        className={style.add_button}
                        onClick={() => setModalValues((prev) => ({ ...prev, add: true }))}
                    >
                        Add Restaurant
                    </button>
                </div>
                <div className={style.table_container}>
                    {loading ? null : restaurants.length > 0 ? (
                        <Table
                            columns={restaurentColumns({ onDelete: handleDelete, onEdit: handleUpdate })}
                            data={restaurants}
                        />
                    ) : (
                        <EmptyState />
                    )}
                </div>
            </div>

            <Modal
                isOpen={modalValues.add}
                onClose={() => setModalValues((prev) => ({ ...prev, add: false }))}>
                <AddRestaurantForm onClose={() => setModalValues((prev) => ({ ...prev, add: false }))} onAdd={refreshRestaurant}/>
            </Modal>


            <Modal
                isOpen={modalValues.edit}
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
        </div>
    )
}

export default Dashboard