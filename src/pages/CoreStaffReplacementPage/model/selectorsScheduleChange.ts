import { createSelector } from "@reduxjs/toolkit";
import { brigadesMapper } from "../../../entities/brigades/model/selectors/mapperBrigades";
import type { Brigade } from "../../../entities/brigades/types/brigades.dto";
import { personsMapper } from "../../../entities/persons/model/selector/selectorPersons";
import type { Persons } from "../../../entities/persons/types/persons.dto";
import { NO_BRIGADE } from "@/global/variables/variablesGlobal";

export const brigadeSortArrCoreStaffReplacement = createSelector(
    
    brigadesMapper,

    (brigades): Brigade[] => {

        const sortBrigades = [...brigades].sort(

            (a,b) => a.number_brigade - b.number_brigade

        )

        const noBrigadeItem: Brigade = {
            id: NO_BRIGADE.id,
            name: 'Без Бригады',
            cycle_start_date: null,
            installation_id: sortBrigades[0]?.installation_id,
            number_brigade: 0,
        }

        return [noBrigadeItem, ...sortBrigades];

    }

)

export const peopleMapCoreStaffReplacement = createSelector(

    personsMapper,

    (people): Map<string, Persons[]> => {

        const arrSort = [...people].sort((a, b) => (
            b.discharge - a.discharge
        ));
        
        const map = new Map<string, Persons[]>();

        arrSort.forEach((person) => {

            const key = person.brigade_id ?? NO_BRIGADE.id;

            if (!map.has(key)) {

                map.set(key, []);

            }

            map.get(key)!.push(person);
        })

        return map;

    }

)

export const peopleMapIdKeyCoreStaffReplacement = createSelector(

    personsMapper,

    (people): Map<string, Persons> => {

        const map = new Map<string, Persons>();

        people.forEach((person) => {

            const key: string = person.id;

            if(!map.has(key)){
                map.set(key, person);
            }

        });

        return map;
    }
)