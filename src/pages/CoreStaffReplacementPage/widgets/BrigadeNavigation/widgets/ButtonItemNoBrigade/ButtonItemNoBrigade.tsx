import { NO_BRIGADE } from '@/global/variables/variablesGlobal';
import styles from './ButtonItemNoBrigade.module.scss';

interface Props {
    currentBrigade: boolean,
    setIsBrigadeSelectId: (brigadeClick: string) => void;
}

export function ButtonItemNoBrigade (
    {
        currentBrigade,
        setIsBrigadeSelectId
    }: Props
) {

    return (

        <li 
            className={`
                ${styles['buttonItemNoBrigade']}
                ${currentBrigade && styles['buttonItemNoBrigade--current']}    
            `}
        >

            <button
                onClick={() => {
                    setIsBrigadeSelectId(NO_BRIGADE.id);
                }}
                className={`
                    ${styles['buttonItemNoBrigade__button']}
                `}
            >
                0
            </button>

        </li>

    )
}