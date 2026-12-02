import type { Persons } from "@/entities/persons/types/persons.dto";
import type { SortShiftDay } from "@/entities/shifts/types/shifts.dto";
import { supabase } from "@/shared/api/supabase/client";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

type IdSelectedUser = {
    id: string;
};

interface Props {

    currentWorkerWithProblems: Persons | null;
    shiftsToday: SortShiftDay | null;
    isLoading: boolean;
    brigadeIdParam: string | null;
    personIdParam: string | null;
    dateStore: string;
    refetchData: () => Promise<void>;

}

export function useSelectedWorkerReplace (
    {
        currentWorkerWithProblems,
        shiftsToday,
        isLoading,
        brigadeIdParam,
        personIdParam,
        dateStore,
        refetchData
    }: Props
) {

    const navigate = useNavigate();

    // Состояние для того чтобы когда пользователь нажал кнопку применить
    // для замены, экран стал полутемным показав что идет процес замены
    const [isLoadingReplacePerson, setIsLoadingReplacePerson] = useState<boolean>(false);

    // защита от вызовов при API вызове
    const isRequestSent = useRef(false);

    // состояние где хранится id человека 
    // на которого кликнул пользователь
    const [isSelectedNewWorker, setIsSelectedNewWorker] = useState<IdSelectedUser | null>(null);

    // Передаем в WorkerReplaceBlockWithProblems
    // когда пользователь выбрал оператора который будет заменять
    // то открывается доступ к кнопки применить и при нажатии на нее меняется это состоянии 
    const [apply, setApply] = useState<boolean>(false);

    // Текущий сотрудник, которого меняют
    const currentWorkerObj = !isLoading && currentWorkerWithProblems
        ? {
            id: currentWorkerWithProblems.id,
            name: currentWorkerWithProblems.name,
            surname: currentWorkerWithProblems.surname,
            otherSurname: currentWorkerWithProblems.other_surname,
            numberBrigade: currentWorkerWithProblems.brigade_name?.number_brigade ?? null,
            jobTitle: currentWorkerWithProblems.job_title,
            block: currentWorkerWithProblems.block,
            discharge: currentWorkerWithProblems.discharge,
            avalibleBlocks: currentWorkerWithProblems.he_can ?? [],
            objectSelectUser: isSelectedNewWorker,
            setApply: setApply,
            redAlarm: currentWorkerWithProblems.redAlarm ?? [],
            yellowAlarm: currentWorkerWithProblems.yellowAlarm ?? [],
        }
        : null
    ;
    
    // Получили один объект выбранного дня
    // Map {

    //   date: "2026-11-28",

    //   shifts: [                                                 

    //     {
    //       id: "2026-11-28-b3",

    //       brigade: {},

    //       peopleOnThisDay: [],

    //       code: "Н",
    //       label: "Ночь",
    //       date: "2026-11-28",
    //       russianDate: "28-11-2026",
    //       startTime: "20:00",
    //       endTime: "08:00",
    //       isFutureDate: true,
    //       isPastDate: false,
    //       isToday: false,
    //       notHuman: true,
    //       howManyNotHuman: 5,
    //       weekday: "сб",
    //       hasRedAlarm: true,
    //       hasYellowAlarm: false,
    //       color: red,

    //     },
        
    //   ],

    //   personsWithoutBrigade: [],

    //   personsRemovedFromBrigade: []

    // }
    // Теперь преобразуем его вытащив людей из
    // shifts.peopleOnThisDay
    // personsWithoutBrigade
    // personsRemovedFromBrigade
    // И найдем оператора на которого кликнул пользователь
    const newWorker: Persons | null = !isLoading && isSelectedNewWorker && shiftsToday
        ? [
            ...shiftsToday.shifts.flatMap((shift) => shift.peopleOnThisDay),
            ...shiftsToday.personsWithoutBrigade,
            ...shiftsToday.personsRemovedFromBrigade
        ].find((person) => person.id === isSelectedNewWorker.id) ?? null
        : null
    ;
    
    const newWorkerObj = newWorker
        ?  {
                id: newWorker.id,
                name: newWorker.name,
                surname: newWorker.surname,
                otherSurname: newWorker.other_surname,
                numberBrigade: newWorker.brigade_name?.number_brigade ?? null,
                jobTitle: newWorker.job_title,
                block: newWorker.block,
                discharge: newWorker.discharge,
                avalibleBlocks: newWorker.he_can ?? [],
                objectSelectUser: isSelectedNewWorker,
                setApply: setApply,
                redAlarm: newWorker.redAlarm ?? [],
                yellowAlarm: newWorker.yellowAlarm ?? [],
            }
        : null
    ;

    // при нажатии на кнопку применить в карточке оператора
    // страница поднимается наверх
    useEffect(() => {
    
        if(!isSelectedNewWorker){
            return
        }

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })

    }, [isSelectedNewWorker])

    // API запрос, для замены
    useEffect(() => {

        if (
            !apply ||
            !newWorker ||
            !brigadeIdParam ||
            isRequestSent.current
        ) {
            return;
        }

        isRequestSent.current = true;

        const selectedWorker = newWorker;

        async function updatePersonBrigade() {

            try {

                setIsLoadingReplacePerson(true);

                const { error } = await supabase
                    .from('person_replacements')
                    .insert({
                        date: dateStore,

                        person_who_was_replaced_id: personIdParam,
                        person_who_was_replaced_brigade_id: brigadeIdParam,

                        person_replaced_id: selectedWorker.id,
                        person_replaced_brigade_id: selectedWorker.brigade_id
                    });

                if (error) {
                    throw error;
                }

                await refetchData();

                navigate('/');

                toast.success(
                    'Замена успешно применена'
                )

            } catch (error) {

                toast.error(
                    'Ошибка при добавлении замены',
                );

                console.error(
                    'Ошибка ',
                    error
                )

            } finally {

                setIsSelectedNewWorker(null);
                setIsLoadingReplacePerson(false);
                setApply(false);
                isRequestSent.current = false;
            }

        }

        updatePersonBrigade();

    }, [
        apply,
        newWorker,
        brigadeIdParam,
        personIdParam,
        dateStore,
        navigate
    ]);

    return {
        currentWorkerObj,
        newWorkerObj,
        isLoadingReplacePerson,
        isSelectedNewWorker,
        setIsSelectedNewWorker
    }

}