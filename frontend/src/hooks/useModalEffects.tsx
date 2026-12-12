import { useEffect } from "react"

const useModalEffects = (
    isOpen: boolean,
    onClose: () => void
) => {

    useEffect(()=> {
        if(!isOpen) return;

        const handleKeyDown = (event:KeyboardEvent) => {
            if(event.key === 'Escape') {
                onClose();
            }
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown',handleKeyDown);

        return () => {
            window.removeEventListener('keydown',handleKeyDown);
            document.body.style.overflow = previousOverflow;
        }

    },[isOpen,onClose]);
}

export default useModalEffects