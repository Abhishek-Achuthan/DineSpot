import { useState } from "react"
import style from './AddRestaurantForm.module.css'


const AddRestaurantForm = () => {
    const [formData,setFormData] = useState({
        name:'',
        address:'',
        contact:''
    })

    const handleSubmit =(event:React.SubmitEvent<HTMLFormElement>)=> {
        event.preventDefault();
        console.log(formData);
    }

    const handleChange = (event:React.ChangeEvent<HTMLInputElement>) => {
        const {name,value} =  event.target;
        setFormData(prev => ({...prev,[name]:value}));
    }

    return (
        <form onSubmit={handleSubmit} className={style.form}>
            <div className={style.form_group}>
                <h1>Add Restaurant</h1>
                <label htmlFor="restaurant-name">Name</label>
                <input
                    id="restaurant-name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Restaurant Name"
                    name="name"
                />
            </div>
            <div className={style.form_group}>
                <label htmlFor="restaurant-address">Address</label>
                <input
                    id="restaurant-address"
                    type="text"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="add address..."
                    name="address"
                />
            </div>
            <div className={style.form_group}>
                <label htmlFor="restaurant-contact">Contact</label>
                <input
                    id="restaurant-contact"
                    type="text"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="enter contact details..."
                    name="contact"
                />
            </div>
            <div className={style.form_button}>
              <button type="submit">Submit</button>
            </div>
        </form>
    )
}

export default AddRestaurantForm

