import style from './Modal.module.css'
import type { ModalProps } from '../../types'
import useModalEffects from '../../hooks/useModalEffects';

const Modal = (props: ModalProps) => {

    useModalEffects(props.isOpen,props.onClose)

    if (!props.isOpen) return null;

    return (
        <div className={`${style.modal_container} ${style[props.position ?? 'center']}`} onClick={props.onClose}>
            <div className={style.modal} onClick={(event) => event.stopPropagation()}>
                {props.children}
            </div>
        </div>
    )
}

export default Modal;