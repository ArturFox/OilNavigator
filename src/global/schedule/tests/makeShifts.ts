import type { Brigade } from "@/entities/brigades/types/brigades.dto";
import { brigadesTest } from "./makeBrigades";
import type { Shift } from "@/entities/shifts/types/shifts.dto";

// Создаём тестовые смены для всех бригад
function makeShifts(brigades: Brigade[]): Shift[] {

    const shifts: Shift[] = [];

    const schedule = [
        // Бригада 1
        [
            { label: "Ночь", code: "Н", start_time: "00:00", end_time: "08:00", color: "#70A7FF" },
            { label: "Ночь", code: "Н", start_time: "00:00", end_time: "08:00", color: "#70A7FF" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Утро", code: "У", start_time: "08:00", end_time: "16:00", color: "#FFAD66" },
            { label: "Утро", code: "У", start_time: "08:00", end_time: "16:00", color: "#FFAD66" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Вечер", code: "В", start_time: "16:00", end_time: "00:00", color: "#B58CFF" },
            { label: "Вечер", code: "В", start_time: "16:00", end_time: "00:00", color: "#B58CFF" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" }
        ],

        // Бригада 2
        [
            { label: "Утро", code: "У", start_time: "08:00", end_time: "16:00", color: "#FFAD66" },
            { label: "Утро", code: "У", start_time: "08:00", end_time: "16:00", color: "#FFAD66" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Вечер", code: "В", start_time: "16:00", end_time: "00:00", color: "#B58CFF" },
            { label: "Вечер", code: "В", start_time: "16:00", end_time: "00:00", color: "#B58CFF" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Ночь", code: "Н", start_time: "00:00", end_time: "08:00", color: "#70A7FF" },
            { label: "Ночь", code: "Н", start_time: "00:00", end_time: "08:00", color: "#70A7FF" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" }
        ],

        // Бригада 3
        [
            { label: "Вечер", code: "В", start_time: "16:00", end_time: "00:00", color: "#B58CFF" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Ночь", code: "Н", start_time: "00:00", end_time: "08:00", color: "#70A7FF" },
            { label: "Ночь", code: "Н", start_time: "00:00", end_time: "08:00", color: "#70A7FF" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Утро", code: "У", start_time: "08:00", end_time: "16:00", color: "#FFAD66" },
            { label: "Утро", code: "У", start_time: "08:00", end_time: "16:00", color: "#FFAD66" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Вечер", code: "В", start_time: "16:00", end_time: "00:00", color: "#B58CFF" }
        ],

        // Бригада 4
        [
            { label: "Вечер", code: "В", start_time: "16:00", end_time: "00:00", color: "#B58CFF" },
            { label: "Вечер", code: "В", start_time: "16:00", end_time: "00:00", color: "#B58CFF" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Ночь", code: "Н", start_time: "00:00", end_time: "08:00", color: "#70A7FF" },
            { label: "Ночь", code: "Н", start_time: "00:00", end_time: "08:00", color: "#70A7FF" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Утро", code: "У", start_time: "08:00", end_time: "16:00", color: "#FFAD66" },
            { label: "Утро", code: "У", start_time: "08:00", end_time: "16:00", color: "#FFAD66" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" }
        ],

        // Бригада 5
        [
            { label: "Утро", code: "У", start_time: "08:00", end_time: "16:00", color: "#FFAD66" },
            { label: "Утро", code: "У", start_time: "08:00", end_time: "16:00", color: "#FFAD66" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Вечер", code: "В", start_time: "16:00", end_time: "00:00", color: "#B58CFF" },
            { label: "Вечер", code: "В", start_time: "16:00", end_time: "00:00", color: "#B58CFF" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Ночь", code: "Н", start_time: "00:00", end_time: "08:00", color: "#70A7FF" },
            { label: "Ночь", code: "Н", start_time: "00:00", end_time: "08:00", color: "#70A7FF" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" },
            { label: "Отдых", code: "О", start_time: null, end_time: null, color: "#D6D5D0" }
        ]
    ];

    for (const [index, brigade] of brigades.entries()) {

        schedule[index]?.forEach((shift, day_index) => {

            shifts.push({
                id: `shift-${brigade.id}-${day_index}`,
                brigade_id: brigade.id,
                day_index,
                ...shift
            });

        });

    }

    return shifts;
}

export const shiftsTest: Shift[] = makeShifts(brigadesTest);