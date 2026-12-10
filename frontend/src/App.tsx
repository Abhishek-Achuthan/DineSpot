import Table from "./components/Table/Table"
import { restaurentColumns } from "./config/restaurentTable.config"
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

const App = () => {
  return (
    <div>
      <Table columns={restaurentColumns} data={restaurants}/>
    </div>
  )
}

export default App