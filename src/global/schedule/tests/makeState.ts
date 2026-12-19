import type { Brigade } from "@/entities/brigades/types/brigades.dto";
import { brigadesTest } from "./makeBrigades";
import { personsTest, personsWithoutBrigadeTest } from "./makePersons";
import { replacementsTest } from "./makeReplacement";
import { shiftsTest } from "./makeShifts";
import type { Persons } from "@/entities/persons/types/persons.dto";
import type { Shift } from "@/entities/shifts/types/shifts.dto";
import type { PersonReplacementMapper } from "@/entities/personReplacement/types/personReplacement.dto";

type MakeStateParams = {
    brigadesArr: Brigade[];
    personsMap: Persons[];
    shiftMap: Shift[];
    personsReplacementArr: PersonReplacementMapper[];
    dateStore: string;
    personsMapper: Persons[];
};

function makeState(
    {
        brigadesArr,
        shiftMap,
        dateStore,
        personsMap,
        personsReplacementArr,
        personsMapper,
    }: MakeStateParams
) {
    return {
        date: {
            day: dateStore
        },
        __test: {
            brigades: brigadesArr,
            persons: personsMap,
            shifts: shiftMap,
            replacements: personsReplacementArr,
            personsMapper
        }
    } as any;
}

const currentDate = new Date();

const year: number = currentDate.getFullYear();

const month: number = currentDate.getMonth();

export const stateTest = makeState({
    brigadesArr: brigadesTest,
    shiftMap: shiftsTest,
    dateStore: `${year}-${String(month + 1).padStart(2, "0")}-01`,
    personsMap: [...personsTest, ...personsWithoutBrigadeTest],
    personsReplacementArr: replacementsTest,
    personsMapper: [...personsTest, ...personsWithoutBrigadeTest]
});