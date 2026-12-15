import { useState } from "react";
import Table from "./components/Table/Table"
import { restaurentColumns } from "./components/Table/restaurentTable.config"
import Modal from "./components/modal/Modal";
import AddRestaurantForm from "./components/modal/AddRestaurantForm";



const handleEdit = (restaurent: Restaurant) => {
  console.log('Edit: ', restaurent)
}

const handleDelete = (restaurent: Restaurant) => {
  console.log('Delete: ', restaurent)
}



const App = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      {/* <Table columns={restaurentColumns({onEdit:handleEdit,onDelete:handleDelete})} data={restaurants}/> */}
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        children={<AddRestaurantForm />}
      />
    </div>
  )
}

export default App