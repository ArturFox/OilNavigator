import { brigadesMapper } from "@/entities/brigades/model/selectors/mapperBrigades";
import type { Brigade } from "@/entities/brigades/types/brigades.dto";
import { personsMapper } from "@/entities/persons/model/selector/selectorPersons";
import type { Persons } from "@/entities/persons/types/persons.dto";
import { NO_BRIGADE, PERSON_REPLACED } from "@/global/variables/variablesGlobal";
import { createSelector } from "@reduxjs/toolkit";

export const globalAllBrigades = createSelector(

    brigadesMapper,

    (brigades): Brigade[] => {

        const coreBrigade: Brigade[] = [...brigades].sort((a,b) => {

            return a.number_brigade - b.number_brigade
        });

        return coreBrigade
    }

)

export const globalAllBrigadesWithAdditionalGroups = createSelector(

    brigadesMapper,

    (brigades): Brigade[] => {

        const coreBrigade: Brigade[] = [...brigades].sort((a,b) => {

            return a.number_brigade - b.number_brigade
        });

        const brigadeWithOutBrigade: Brigade = {
            id: NO_BRIGADE.id,
            name: NO_BRIGADE.name,
            cycle_start_date: null,
            installation_id: coreBrigade[0].installation_id,
            number_brigade: 0,
        };

        const brigadeReplaced: Brigade = {
            id: PERSON_REPLACED.id,
            name: PERSON_REPLACED.name,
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

export const globalCategoriesForFilter = createSelector (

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

export const globalPeopleSortedByDischarge = createSelector (

    personsMapper,

    (people): Persons[] => {

        const sortPeople = [...people].sort((a,b) => (

            b.discharge - a.discharge

        ));

        return sortPeople
        
    }
)