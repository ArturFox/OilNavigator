import type { PersonReplacementMapper } from "@/entities/personReplacement/types/personReplacement.dto";

// Создаём тестовые замены
export const replacementsTest: PersonReplacementMapper[] = [
    // Цепочка замен в один день:
    // Первый сотрудник бригады 3 -> сотрудник без бригады ->
    // сотрудник первой бригады -> первый сотрудник бригады 3
    {
        id: "replacement-1",
        date: "2026-12-06",
        created_at: "2026-01-01T10:00:00",

        personWhoWasReplacedId: "person-3-1",
        personWhoWasReplacedBrigadeId: "brigade-3",

        personReplacedId: "person-no-brigade-1",
        personReplacedBrigadeId: null
    },
    {
        id: "replacement-2",
        date: "2026-12-06",
        created_at: "2026-01-01T10:10:00",

        personWhoWasReplacedId: "person-no-brigade-1",
        personWhoWasReplacedBrigadeId: "brigade-3",

        personReplacedId: "person-1-1",
        personReplacedBrigadeId: "brigade-1"
    },
    {
        id: "replacement-3",
        date: "2026-12-06",
        created_at: "2026-01-01T10:20:00",

        personWhoWasReplacedId: "person-1-1",
        personWhoWasReplacedBrigadeId: "brigade-3",

        personReplacedId: "person-3-1",
        personReplacedBrigadeId: "brigade-3"
    },

    //Один сотрудник заменяет двух разных сотрудников
    {
        id: "replacement-4",
        date: "2026-12-06",
        created_at: "2026-01-01T11:00:00",

        personWhoWasReplacedId: "person-4-1",
        personWhoWasReplacedBrigadeId: "brigade-4",

        personReplacedId: "person-no-brigade-2",
        personReplacedBrigadeId: null
    },
    {
        id: "replacement-5",
        date: "2026-12-06",
        created_at: "2026-01-01T11:10:00",

        personWhoWasReplacedId: "person-4-2",
        personWhoWasReplacedBrigadeId: "brigade-4",

        personReplacedId: "person-no-brigade-2",
        personReplacedBrigadeId: null
    }
];