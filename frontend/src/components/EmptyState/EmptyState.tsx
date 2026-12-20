import style from './EmptyState.module.css'
import locationNotFound from '/location-not-found-svgrepo-com.svg'

const EmptyState = () => {
    return (
        <div className={style.container}>
            <img src={locationNotFound} alt="No restaurants found" className={style.image} />
            <h2 className={style.title}>No restaurants found</h2>
            <p className={style.subtitle}>Try adjusting your search or add a new restaurant.</p>
        </div>
    )
}

export default EmptyState
