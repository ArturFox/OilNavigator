import type { RootState } from "@/app/store/store";
import { brigadesMapper } from "@/entities/brigades/model/selectors/mapperBrigades";
import type { Brigade } from "@/entities/brigades/types/brigades.dto";
import { personsMapper } from "@/entities/persons/model/selector/selectorPersons";
import type { Persons } from "@/entities/persons/types/persons.dto";
import type { SortShiftDay } from "@/entities/shifts/types/shifts.dto";
import { sortShiftMap } from "@/pages/Home/adminPage/model/selectorsAdminPage";
import { createSelector } from "@reduxjs/toolkit";

interface BrigadesWithPeople {
    brigadeId: string;
    people: Persons[];
}

export const brigadesSort = createSelector(

    brigadesMapper,

    (brigades): Brigade[] => {

        const coreBrigade: Brigade[] = [...brigades].sort((a,b) => {

            return a.number_brigade - b.number_brigade
        });

        const brigadeWithOutBrigade: Brigade = {
            id: 'no_brigade',
            name: 'Без Бригады',
            cycle_start_date: null,
            installation_id: coreBrigade[0].installation_id,
            number_brigade: 0,
        };

        const brigadeReplaced: Brigade = {
            id: 'personReplaced',
            name: 'Замененые',
            cycle_start_date: null,
            installation_id: coreBrigade[0].installation_id,
            number_brigade: 0,
        };

        const allBrigades: Brigade[] = [
            brigadeReplaced,
            brigadeWithOutBrigade,
            ...coreBrigade
        ];

        return allBrigades;

    }

)

const selectDate = (state: RootState) => state.date.day;

export const brigadesWithPeopleForSelectedDay = createSelector(
    sortShiftMap,
    selectDate,
    brigadesSort,

    (shiftsMap, dateStore, brigades): BrigadesWithPeople[] => {

        // Получаем смены по выбранному дню
        const shiftsToday: SortShiftDay | null = shiftsMap.get(dateStore) ?? null;

        if (!shiftsToday) return [];

        const peopleOnSelectedDay: Persons[] = shiftsToday?.shifts.flatMap((shift) => {

            return shift.peopleOnThisDay

        });

        // Создаём уникальные ID бригад
        const uniqueBrigadeIds: Set<string> = new Set([
            ...brigades.map((brigade) => brigade.id)
        ]);

        const brigadesWithPeople: BrigadesWithPeople[] = [...uniqueBrigadeIds].map((brigadeId) => {

            let brigadePeople: Persons[] = [];

            if (brigadeId === 'no_brigade') {

                brigadePeople = shiftsToday.personsWithoutBrigade;

            } else if (brigadeId === 'personReplaced') {

                brigadePeople = shiftsToday.personsRemovedFromBrigade;

            } else {

                brigadePeople = peopleOnSelectedDay.filter(
                    (person) => person.brigade_id === brigadeId
                );

            }

            return {
                brigadeId,
                people: brigadePeople
            };

        });

        return brigadesWithPeople;
        
    }

)

export const filterOptionsSelectorReplaseWorkerWithProplems = createSelector (

    personsMapper,

    (people) => {

        const jobTitles = [...new Set(people.map((person) => person.job_title))]

        const blocks = [...new Set(people.map((person) => person.block))]

        const discharges = [...new Set(people.map((person) => person.discharge))]

        return {
            jobTitles,
            blocks,
            discharges
        }

    }

)