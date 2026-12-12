import { useState } from "react";
import Table from "./components/Table/Table"
import { restaurentColumns } from "./components/Table/restaurentTable.config"
import Modal from "./components/modal/Modal";
import type { Restaurent } from "./types";

const restaurants: Restaurent[] = [
    {
        name: "Burger House",
        address: "Thrissur",
        contact_info: "9876543210",
    },
    {
        name: "Pizza Corner",
        address: "Kochi",
        contact_info: "9876543211",
    },
    {
        name: "Food Palace",
        address: "Calicut",
        contact_info: "9876543212",
    },
];

const handleEdit = (restaurent :Restaurent) => {
  console.log('Edit: ',restaurent)
}

const handleDelete = (restaurent: Restaurent) => {
  console.log('Delete: ',restaurent)
}



const App = () => {
  const [isOpen,setIsOpen] = useState(true);

  return (
    <div>
      {/* <Table columns={restaurentColumns({onEdit:handleEdit,onDelete:handleDelete})} data={restaurants}/> */}
       <Modal isOpen={isOpen} onClose={()=>setIsOpen(false)} children={
        <>
        <h1>Hellooo</h1>
        <h2>You are gonna build here</h2>
       </>} />
    </div>
  )
}

export default App