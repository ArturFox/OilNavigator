import { Plus } from 'lucide-react';
import styles from './MissingPersonDropdownItem.module.scss';

interface MissingPersonDropdownItemProps {
    addPerson: (brigadeId: string | null, startDate: string) => void;
    isPastDate: boolean;
    brigadeId: string | null;
    date: string;
}

export function MissingPersonDropdownItem (
    {
        addPerson,
        isPastDate,
        brigadeId,
        date
    }: MissingPersonDropdownItemProps
) {

    return (

        <li
            className={`
                ${styles["dontHavePerson"]}
            `}
        >

            <div 
                className={`
                    ${styles["dontHavePerson__personInfo"]}
                `}
            >
        
                <span
                    className={`
                        ${styles["dontHavePerson__personInfo-text"]}
                    `}
                >
                    Не хватает 
                </span>

            </div>

            <div className={styles["dontHavePerson__blockButton"]}>
                
                <button 
                    className={styles["dontHavePerson__blockButton-addPerson"]}
                    type="button"
                    aria-label={`Не хватает человека`}
                    onClick={() => addPerson(brigadeId, date)}
                    disabled={isPastDate === true}
                >
                    <Plus
                        size={16}
                    />
                </button>

            </div>

        </li>

    )
}