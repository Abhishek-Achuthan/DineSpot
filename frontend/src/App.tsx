import Table from "./components/Table/Table"
import { restaurentColumns } from "./components/Table/restaurentTable.config"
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
  return (
    <div>
      <Table columns={restaurentColumns({onEdit:handleEdit,onDelete:handleDelete})} data={restaurants}/>
    </div>
  )
}

export default App