import { BadgeCheck, OctagonAlert } from 'lucide-react';
import styles from './MasterCard.module.scss';

interface Props {
    hasRedAlarm: boolean;
    hasYellowAlarm: boolean;
    isPastDate: boolean;
    russianDate: string;
    shiftStartTime: string;
    shiftEndTime: string;
    brigadeName: string
}

export function MasterCard ({
    hasRedAlarm, 
    hasYellowAlarm,  
    isPastDate,
    russianDate,
    shiftStartTime,
    shiftEndTime,
    brigadeName
}: Props) {

    const statusIcon = isPastDate
    ? <OctagonAlert className={styles["personCard__statusIcon--gray"]} aria-hidden="true" />
    : hasRedAlarm && hasYellowAlarm
        ? <OctagonAlert className={styles["personCard__statusIcon--mixed"]} aria-hidden="true" />
        : hasRedAlarm
            ? <OctagonAlert className={styles["personCard__statusIcon--red"]} aria-hidden="true" />
            : hasYellowAlarm
                ? <OctagonAlert className={styles["personCard__statusIcon--yellow"]} aria-hidden="true" />
                : <BadgeCheck className={styles["personCard__statusIcon--green"]} aria-hidden="true" />
    ;

    const statusText = isPastDate
    ? <span className={styles["personCard__textStatus--gray"]}>Этот день прошёл</span>
    : hasRedAlarm && hasYellowAlarm
        ? <span className={styles["personCard__textStatus--mixed"]}>Что-то не так</span>
        : hasRedAlarm
            ? <span className={styles["personCard__textStatus--red"]}>Что-то не так</span>
            : hasYellowAlarm
                ? <span className={styles["personCard__textStatus--yellow"]}>Что-то не так</span>
                : <span className={styles["personCard__textStatus--green"]}>Проблем нет</span>
    ;

    return (

        <div
            className={styles["personCard"]}
        >

            <div className={styles["personCard__header"]}>

                <div className={styles["personCard__mainInfo"]}>

                    <div 
                        className={`
                            ${styles["personCard__icon"]}
                            ${isPastDate && styles["personCard__icon--gray"]}    
                        `}
                        aria-hidden="true"
                    >
                        {statusIcon}
                    </div>

                    <div 
                        className={styles["personCard__statusTextBlock"]}
                    >

                        <span 
                            className={`
                                ${styles["personCard__brigadeName"]}
                                ${isPastDate && styles["personCard__brigadeName--gray"]}    
                            `}
                        >

                            {brigadeName ?? 'Такой бригады нету'}

                        </span>
                        
                        
                        {statusText}

                    </div>

                </div>

            </div>

            <div className={`
                ${styles["personCard__russianDate"]}
                ${isPastDate && styles["personCard__russianDate--gray"]}
            `}>

                <span>
                    {russianDate}
                </span>

                <span>
                    {shiftStartTime} - {shiftEndTime}
                </span>

            </div>

        </div>
    )
}