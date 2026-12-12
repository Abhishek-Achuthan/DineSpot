import style from './Modal.module.css';
import type { ModalProps } from '../../types';
import useModalEffects from '../../hooks/useModalEffects';
import close_icon from '../../assets/close.svg'

const Modal = (props: ModalProps) => {

    useModalEffects(props.isOpen,props.onClose)

    if (!props.isOpen) return null;

    return (
        <div className={`${style.modal_container} ${style[props.position ?? 'center']}`} onClick={props.onClose}>
            <div className={style.modal} onClick={(event) => event.stopPropagation()}>
                <button
                    type='button'
                    className={style.close_button}
                    onClick={props.onClose}
                >
                    <img src={close_icon} alt="" />
                </button>
                {props.children}
            </div>
        </div>
    )
}

export default Modal;