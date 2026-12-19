import type { Persons } from "@/entities/persons/types/persons.dto";
import type { SortShiftDay } from "@/entities/shifts/types/shifts.dto";

type IdSelectedUser = {
    id: string;
    brigadeId: string;
    index: number;
};

interface Props {
    shiftsToday: SortShiftDay | null;
    isLoading: boolean;
    isSelectedNewWorker: IdSelectedUser | null;
    brigadeIdParam: string | null;
}

export function useWorkersOnDay({
    shiftsToday,
    isLoading,
    isSelectedNewWorker,
    brigadeIdParam,
}: Props) {

    // Получаем всем сотрудников за этот день 
    const allPeopleOnThisDay: Persons[] = shiftsToday
        ? [
            ...shiftsToday.shifts.flatMap((shift) => shift.peopleOnThisDay),
            ...shiftsToday.personsWithoutBrigade,
            ...shiftsToday.personsRemovedFromBrigade,
        ]
        : []
    ;

    // Получаем сотрудников, у которых есть бригады
    const brigadePeople: Persons[] = shiftsToday
        ? shiftsToday.shifts.flatMap((shift) => shift.peopleOnThisDay)
        : []
    ;

    // Находим оператора на которого нажали 
    const newWorker: Persons | null =
        !isLoading && isSelectedNewWorker && shiftsToday
            ? allPeopleOnThisDay.find(
                (person) => person.id === isSelectedNewWorker.id
            ) ?? null
            : null
        ;
    ;

    // Проверяем, есть ли выбранный сотрудник уже в составе бригады,
    // в которую начальник хочет его добавить. 
    // Если есть значит, возникнет дубликат
    const dublicatePerson: boolean = brigadePeople.some(
        (person) =>
            person.id === newWorker?.id &&
            person.brigade_id === brigadeIdParam
    );

    // Если сотрудник уже есть в выбранной бригаде,
    // считаем, сколько раз он встречается в общем списке сотрудников за этот день.
    // Если дубликата нет возвращаем 0.
    const howManyDublicatePerson = dublicatePerson
        ? allPeopleOnThisDay.filter(
            (person) =>
                person.id === newWorker?.id &&
                person.brigade_id === brigadeIdParam
        ).length
        : 0
    ;

    return {
        newWorker,
        dublicatePerson,
        howManyDublicatePerson,
    };
}