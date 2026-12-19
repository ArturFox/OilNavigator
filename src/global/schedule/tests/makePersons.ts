import type { Persons } from "@/entities/persons/types/persons.dto";
import { brigadesTest } from "./makeBrigades";

export const personsTest: Persons[] = [];
export const personsWithoutBrigadeTest: Persons[] = [];

brigadesTest.forEach((brigade, i) => {

    for (let j = 0; j < 5; j++) {

        personsTest.push({
            id: `person-${i + 1}-${j + 1}`,

            name: `И${j + 1}`,
            surname: `Ф${j + 1}`,
            other_surname: `О${j + 1}`,

            role: "user",

            brigade_id: brigade.id,
            brigade_name: {
                number_brigade: brigade.number_brigade
            },
            installation_id: brigade.installation_id,
            
            discharge: 5,
            block: "",
            job_title: "Сотрудник",

            phone_number: null,
            birthday: null,
            he_can: [],

            vacation_start: i === 0 && j === 0 ? "2026-12-01" : null,
            vacation_end: i === 0 && j === 0 ? "2026-12-10" : null,
            sick_start: null,
            sick_end: null,
            study_start: null,
            study_end: null,
            
            redAlarm: [],
            yellowAlarm: []
        });

    }

})

for (let i = 0; i < 5; i++) {
    personsWithoutBrigadeTest.push({
        id: `person-no-brigade-${i + 1}`,

        name: `NoИ${i + 1}`,
        surname: `NoФ${i + 1}`,
        other_surname: `NoО${i + 1}`,

        role: "user",

        installation_id: "installation-1",
        discharge: 5,
        block: "",
        job_title: "Сотрудник",

        brigade_id: null,
        brigade_name: null,

        phone_number: null,
        birthday: null,
        he_can: [],

        vacation_start: null,
        vacation_end: null,
        sick_start: null,
        sick_end: null,
        study_start: null,
        study_end: null,

        redAlarm: [],
        yellowAlarm: []
    });
}