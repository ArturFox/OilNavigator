import { useEffect, useState } from 'react';
import styles from './PersonDropdownItem.module.scss';
import { ArrowRightLeft, Search } from "lucide-react";


interface PersonDropdownItemProps {
    changePerson: (personId: string, brigadeId: string | null, date: string) => void;
    openModalDetail: (personId: string) => void;
    personId: string;
    isPastDate: boolean;
    name: string;
    surname: string;
    redAlarm: string[];
    yellowAlarm: string[];
    brigadeId: string | null;
    date: string;
}

export function PersonDropdownItem (
    {
        changePerson,
        openModalDetail,
        personId,
        isPastDate,
        name,
        surname,
        redAlarm,
        yellowAlarm,
        brigadeId,
        date
    }:PersonDropdownItemProps
) {

    // Состояние, которое нужно чтобы отображать одну ошибку из redAlarm или yellowAlarm
    const [currentProblem, onCurrentProblem] = useState<number>(0);

    // Общее количество ошибок
    const arrProblem: number = redAlarm.length + yellowAlarm.length;

    // Если общее количество ошибок больше одной,
    // то ставим true и в верстке отображаем число arrProblem 
    // показывая сколько всего ошибок
    const problemsCount: boolean = arrProblem > 1;

    // Проверяем, относится ли текущий индекс к красным ошибкам
    // Если currentProblem меньше длины redAlarm,
    // значит мы сейчас отображаем ошибку из красного массива
    const isRedAlarm: boolean = currentProblem < redAlarm.length;

    // Получаем текущую ошибку из нужного массива.
    // Если isRedAlarm === true, то берём ошибку из redAlarm
    // по текущему индексу currentProblem.
    // Если isRedAlarm === false, то берём ошибку из yellowAlarm,
    // вычитая длину redAlarm из currentProblem,
    // чтобы получить правильный индекс внутри yellowAlarm.
    const currentAlarm: string = isRedAlarm
        ? redAlarm[currentProblem]
        : yellowAlarm[currentProblem - redAlarm.length]
    ;

    // Интервал для смены значения в состоянии
    useEffect(() => {

        if (arrProblem <= 1) return;

        const interval = setInterval(() => {

            onCurrentProblem((prev) => (prev + 1) % arrProblem);

        }, 1500);

        return () => clearInterval(interval);

    }, [arrProblem]);

    return (

        <li
            className={styles["personDropdownItem"]}
        >

            <div 
                className={styles["personDropdownItem__personInfo"]}
            >

                <span
                    className={`
                        ${styles["personDropdownItem__textName"]}
                        ${isPastDate && styles["personDropdownItem__textName--gray"]}
                    `}
                >
                    {surname}
                </span>

                <span
                    className={`
                        ${styles["personDropdownItem__textName"]}
                        ${isPastDate && styles["personDropdownItem__textName--gray"]}    
                    `}
                >
                    {name}
                </span>

            </div>

            {arrProblem > 0 
                ? (
                    <div
                        className={styles["personDropdownItem__alarmBlock"]}
                    >
                        <span
                            className={`
                                ${styles["personDropdownItem__alarmStatus"]}
                                ${isRedAlarm
                                    ? styles["personDropdownItem__alarmStatus--red"]
                                    : styles["personDropdownItem__alarmStatus--yellow"]
                                }    
                            `}
                        >
                            {currentAlarm}
                        </span>

                        {problemsCount && (
                            <span
                                className={styles["personDropdownItem__textName"]}
                            >
                                ({arrProblem})
                            </span>
                        )}
                    </div>
                )
                : (
                    <div
                        className={styles["personDropdownItem__alarmBlock"]}
                    >

                    </div>
                )


            }

            <div className={styles["personDropdownItem__buttons"]}>

                <button
                    className={styles["personDropdownItem__button"]}
                    type="button"
                    onClick={() => changePerson(personId, brigadeId, date)}
                    disabled={isPastDate === true}
                >

                    <ArrowRightLeft 
                        size={16}
                        aria-hidden={true}
                    />

                </button>

                <button 
                    className={styles["personDropdownItem__button"]}
                    type="button"
                    onClick={() => openModalDetail(personId)}
                    disabled={isPastDate === true}
                >
                    <Search 
                        size={16}
                        aria-hidden={true}
                    />
                </button>

            </div>

        </li>

    )
}