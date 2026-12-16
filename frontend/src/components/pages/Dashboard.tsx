import Table from '../Table/Table'
import { restaurentColumns } from '../Table/restaurentTable.config'
import { useDeleteHook } from '../../hooks/useDeleteHook'
import { useUpdateHook } from '../../hooks/useUpdateHook'
import { useGetAllRestaurantHook } from '../../hooks/useGetAllRestaurantHook'
import type { Restaurant } from '../../types/restaurantType'
import { useState } from 'react'


const Dashboard = () => {
   const [page,SetPage] = useState<number>(1);
   
   const data = useGetAllRestaurantHook({page,limit:2})
   console.log(data.restaurants)

   function handleDelete(restaurant:Restaurant) {
       const { deleteRestaurant,loading,error } = useDeleteHook();
       deleteRestaurant(restaurant.id);
       return {loading,error}
   }

   function handleUpdate() {
     
   }

  return (
    <>
     <Table columns={restaurentColumns({onDelete:handleDelete,onEdit:handleUpdate})} data={data.restaurants} />
    </>
  )
}

export default Dashboard