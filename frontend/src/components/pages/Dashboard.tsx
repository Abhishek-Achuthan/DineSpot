import Table from '../Table/Table'
import { restaurentColumns } from '../Table/restaurentTable.config'
import { useDeleteHook } from '../../hooks/useDeleteHook'
import { useGetAllRestaurantHook } from '../../hooks/useGetAllRestaurantHook'
import type { Restaurant } from '../../types/restaurantType'
import { useState } from 'react'
import Pagination from '../pagination/Pagination'
import Modal from "../modal/Modal";
import EditRestaurantForm from "../modal/EditRestaurant";

const Dashboard = () => {
   const [page,SetPage] = useState<number>(1);
   const { deleteRestaurant } = useDeleteHook();
   const {restaurants,removeRestaurant,paginationData} = useGetAllRestaurantHook({page,limit:2});
   const [isOpen,setIsOpen] = useState(true)

   async function handleDelete(restaurant:Restaurant) {
       let deleteId = restaurant.id;
       await deleteRestaurant(deleteId);
       removeRestaurant(deleteId)
   }


   function handleUpdate() {
     setIsOpen(true);
   }

  return (
    <>
     <Table columns={restaurentColumns({onDelete:handleDelete,onEdit:handleUpdate})} data={restaurants} />
     <Modal children={<EditRestaurantForm/>} isOpen={isOpen} onClose={() =>setIsOpen(false)}/>
     <Pagination currentPage={paginationData.page} limit={1} total={paginationData.total} totalPages={paginationData.totalPages} onPageChange={SetPage}/>
    </>
  )
}

export default Dashboard