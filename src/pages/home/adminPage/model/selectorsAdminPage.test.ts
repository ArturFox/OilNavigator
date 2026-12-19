// import type { SortShiftDay } from "@/entities/shifts/types/shifts.dto";
// import { createMonthShift } from "./selectorsAdminPage";
// import { stateTest } from "./tests/makeState";

// // Подменяем входные селекторы тестовыми данными
// jest.mock("../../../../entities/brigades/model/selectors/mapperBrigades", () => ({
//     brigadesMapper: jest.fn((state: any) => state.__test.brigades)
// }));

// jest.mock("../../../../entities/persons/model/selector/selectorPersons", () => ({
//     personsMapper: jest.fn((state: any) => state.__test.personsMapper)
// }));

// jest.mock("../../../../entities/shifts/model/selector/selectorShifts", () => ({
//     shiftsMapper: jest.fn((state: any) => state.__test.shifts)
// }));

// jest.mock("../../../../entities/personReplacement/model/selector/selectorPersonReplacement", () => ({
//     personsReplacementMapper: jest.fn((state: any) => state.__test.replacements)
// }));

// // Проверки:
// //          количество дней
// //          сопадают дни в селекторе с фактическими днями
// //          дубликаты дней
// describe("createMonthShift", () => {

//     const currentDate = new Date();

//     const year: number = currentDate.getFullYear();

//     const month: number = currentDate.getMonth();

//     const daysInMonth: number = new Date(
//         year,
//         month + 1,
//         0
//     ).getDate();

//     const result = createMonthShift(stateTest);

//     it("Проверяем число дней месяца столько сколько и должно быть", () => {
//         expect(result).toHaveLength(daysInMonth);
//     });

//     it("Проверяем каждый день, коректные ли они", () => {

//         result.forEach((day, index) => {

//             const expectedStringDate: string = `${year}-${String(month + 1).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}`;

//             expect(day.date).toBe(expectedStringDate);
//         })
//     })

//     it("Проверяем есть ли дубликаты", () => {

//         const uniqueDates = new Set(result.map((day) => day.date));

//         expect(uniqueDates.size).toBe(result.length);
//     })


// })

// it("Проверяем, что замкнутая цепочка замен не меняет состав бригады", () => {

//     const result: SortShiftDay[] = createMonthShift(stateTest);

//     const day: SortShiftDay | undefined = result.find((day) => day.date === "2026-12-06");

//     expect(day).toBeDefined();

//     // Здесь проверяем, что сотрудники третьей бригады остались на месте
//     const brigade = day?.shifts.find(
//         (shift) => shift.brigade.id === "brigade-3"
//     );

//     expect(brigade).toBeDefined();

//     expect(brigade?.peopleOnThisDay.map((person) => person.id)).toEqual(
//         expect.arrayContaining([
//             "person-3-1",
//             "person-3-2",
//             "person-3-3",
//             "person-3-4",
//             "person-3-5"
//         ])
//     );

// });

// it("Проверяем, что один сотрудник может заменить двух разных сотрудников в одной бригаде", () => {

//     const result: SortShiftDay[] = createMonthShift(stateTest);

//     const day: SortShiftDay | undefined = result.find((day) => day.date === "2026-12-06");

//     expect(day).toBeDefined();

//     // Проверяем, что четвёртая бригада найдена
//     const brigade = day?.shifts.find(
//         (shift) => shift.brigade.id === "brigade-4"
//     );

//     expect(brigade).toBeDefined();

//     const peopleIds = brigade?.peopleOnThisDay.map((person) => person.id);

//     // Проверяем, что оба заменяемых сотрудника отсутствуют
//     expect(peopleIds).not.toContain("person-4-1");
//     expect(peopleIds).not.toContain("person-4-2");

//     // Проверяем, что сотрудник без бригады присутствует только один раз
//     expect(peopleIds?.filter((id) => id === "person-no-brigade-2")).toHaveLength(1);

//     // Проверяем, что остальные сотрудники четвёртой бригады остались на месте
//     expect(peopleIds).toEqual(
//         expect.arrayContaining([
//             "person-4-3",
//             "person-4-4",
//             "person-4-5"
//         ])
//     );

// });

// it('Проверяем что когда сотрудник занимает две позиции в массиве, то при замене одной позиции удалиться только эта одна позиция а вторая останеться', () => {

//     const result: SortShiftDay[] = createMonthShift(stateTest);

//     const day: SortShiftDay | undefined = result.find((day) => day.date === "2026-12-06");

//     expect(day).toBeDefined();
// })