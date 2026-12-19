import type { ModalApplyDublicatePersonProps } from '@/shared/ui/Modal/ModalDublicatePerson/ModalApplyDublicatePerson/types/typesModalApplyDublicatePerson';
import styles from './ModalApplyDublicatePerson.module.scss';

export function ModalApplyDublicatePerson(
    {
        setApply,
        setCancellation
    }: ModalApplyDublicatePersonProps
) {

    return (

        <>

            <h3 
                className={styles["title"]}
            >

                <span
                    className={styles["title-span1"]}
                >
                    Этот сотрудник уже находится в этой бригаде
                </span>
                
                <span>Продолжить?</span>

            </h3>

            <button
                className={styles["modal__apply"]}
                onClick={() => setApply(true)}
            >
                Подтвердить
            </button>

            <button
                className={styles["modal__cansel"]}
                onClick={() => setCancellation(false)}
            >
                Отменить
            </button>

        </>

    );

}