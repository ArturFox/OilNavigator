import { useRef, useState } from "react";
import styles from './BrigadeStatusCardHead.module.scss';
import { ArrowDownWideNarrow } from "lucide-react";
import { MasterCard } from "@/shared/ui/BrigadeStatusCard/BrigadeStatusCardHead/widgets/MasterCard/MasterCard";
import { PersonDropdownItem } from "@/shared/ui/BrigadeStatusCard/BrigadeStatusCardHead/widgets/PersonDropdownItem/PersonDropdownItem";
import { MissingPersonDropdownItem } from './widgets/MissingPersonDropdownItem/MissingPersonDropdownItem';

interface BrigadeStatusCardHeadProps {

    // MasterCard
    shiftId: string;
    hasRedAlarm: boolean;
    hasYellowAlarm: boolean;
    russianDate: string;
    shiftStartTime: string;
    shiftEndTime: string;
    brigadeName: string;

    // Общее
    isPastDate: boolean;

    // PersonDropdownItem
    changePerson: (personId: string, brigadeId: string | null, startDate: string) => void;
    openModalDetail: (personId: string) => void;
    people: {
        id: string;
        name: string;
        surname: string;
        redAlarm: string[];
        yellowAlarm: string[];
        brigadeId: string | null;
        date: string;
    }[]

    // MissingPersonDropdownItem
    howManyWillBePeople: number;
    addPerson: (brigadeId: string | null, startDate: string) => void;
    brigadeId: string | null;
    date: string;
}

export function BrigadeStatusCardHead(
    { 
        shiftId,
        hasRedAlarm, 
        hasYellowAlarm,  
        isPastDate,
        russianDate,
        shiftStartTime,
        shiftEndTime,
        brigadeName,
        changePerson,
        openModalDetail,
        people,
        howManyWillBePeople,
        addPerson,
        brigadeId,
        date
    }: BrigadeStatusCardHeadProps
) {

    // Состояние для открытия списка людей
    const [isOpen, setIsOpen] = useState<boolean>(false);

    // Узнаем хватает ли людей в бригаде
    const missingPeopleCount: number = howManyWillBePeople - people.length;

    // Ref для плавного оькрытия списка людей
    // Мы берем через метод dropdownRef.current?.scrollHeight
    // Делаем высоту height: 0 и overflow: hidden и opacity: 0;
    // То есть в DOM он есть просто обрезан, но мы сразу положили его реальную высоту 
    // если сделать фиксированную высоту через max-height, то может терятся плавность
    const dropdownRef = useRef<HTMLUListElement>(null);
    
    return (

        <li
            className={`
                ${styles['card']}
                ${!isPastDate && styles['card--isFutureDate']}    
            `}
        >  

            <MasterCard
                key={shiftId}
                hasRedAlarm={hasRedAlarm} 
                hasYellowAlarm={hasYellowAlarm}
                isPastDate={isPastDate}
                russianDate={russianDate}
                shiftStartTime={shiftStartTime}
                shiftEndTime={shiftEndTime}
                brigadeName={brigadeName}
            />

            <div
                className={styles["card__arrowDownWideNarrowBlock"]}
            >

                <button 
                    type="button"
                    className={`
                        ${styles["card__arrowDownWideNarrow"]}
                        ${isPastDate && styles["card__arrowDownWideNarrow--gray"]}       
                    `}
                    onClick={() => {
                        setIsOpen(!isOpen)
                    }}
                >

                    <ArrowDownWideNarrow
                        style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "0.3s" }}
                    />

                </button>

            </div>

            <ul 
                ref={dropdownRef}
                className={`
                    ${styles["card__peopleList"]}
                    ${isOpen 
                        ? styles["card__peopleList--open"]
                        : ''
                    }    
                `} 
                style={
                    {height: isOpen
                        ? `${dropdownRef.current?.scrollHeight ?? 0}px`
                        : "0px",
                    }
                }
            >

                {people.map((person) => (

                    <PersonDropdownItem
                        key={person.id}
                        changePerson={changePerson}
                        openModalDetail={openModalDetail}
                        personId={person.id}
                        isPastDate={isPastDate}
                        name={person.name}
                        surname={person.surname}
                        redAlarm={person.redAlarm}
                        yellowAlarm={person.yellowAlarm}
                        brigadeId={person.brigadeId}
                        date={person.date}
                    />

                ))}

                { missingPeopleCount > 0 && !isPastDate && (

                    Array.from({ length: missingPeopleCount }).map((_, index) => (

                        <MissingPersonDropdownItem
                            key={`missing-${index}`}
                            addPerson={addPerson}
                            isPastDate={isPastDate}
                            brigadeId={brigadeId}
                            date={date}
                        />

                    ))

                )}

            </ul>

        </li>
    );
}