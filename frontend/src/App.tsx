import { useState } from "react";
import Modal from "./components/modal/Modal";
import AddRestaurantForm from "./components/modal/AddRestaurantForm";
import type { Restaurant } from "./types/restaurantType";
import Dashboard from "./components/pages/Dashboard";




const App = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      {/* <Table columns={restaurentColumns({onEdit:handleEdit,onDelete:handleDelete})} data={restaurants}/> */}
      <Dashboard/>
      {/* <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        children={<AddRestaurantForm />}
      /> */}
    </div>
  )
}

export default App