import { useState } from "react"
import style from './AddRestaurantForm.module.css'

const EditRestaurantForm = () => {
    const [formData, setFormData] = useState({
        restaurant_name: '',
        address: '',
        contact: '',
    });


    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.stopPropagation();
        console.log(formData)
    }

    const handleChange = (event:React.ChangeEvent<HTMLInputElement>) => {
        const {name,value} =  event.target;
        setFormData(prev => ({...prev,[name]:value}));
    }

    return (
        <form onSubmit={handleSubmit} className={style.form}>
            <div className={style.form_group}>
                <h1>Edit Restaurant</h1>
                <label htmlFor="restaurant-name">Name</label>
                <input
                    id="restaurant-name"
                    type="text"
                    value={formData.restaurant_name}
                    onChange={handleChange}
                    placeholder="Enter restaurant name"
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
                    placeholder="Enter restaurant address"
                    name="address"
                />
            </div>
            <div className={style.form_group}>
                <label htmlFor="restaurant-contact">Contact</label>
                <input
                    id="restaurant-contact"
                    type="tel"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="Enter contact number"
                    name="contact"
                />
            </div>
            <div className={style.form_button}>
                <button type="submit">Submit</button>
            </div>
        </form>
    )
}

export default EditRestaurantForm