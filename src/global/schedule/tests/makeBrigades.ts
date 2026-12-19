import type { Brigade } from "@/entities/brigades/types/brigades.dto";

export const brigadesTest: Brigade[] = [];

const cycleStartDates = [
    "2026-01-01",
    "2026-01-01",
    "2026-01-03",
    "2026-01-02",
    "2026-01-01"
];

for (let i = 0; i < 5; i++) {

    const brigade = {
        id: `brigade-${i + 1}`,
        name: `Бригада ${i + 1}`,
        number_brigade: i + 1,
        installation_id: "installation-1",
        cycle_start_date: cycleStartDates[i]
    };

    brigadesTest.push(brigade);

}