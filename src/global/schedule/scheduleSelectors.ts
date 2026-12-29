import type { RootState } from "@/app/store/store";
import { brigadesMapper } from "@/entities/brigades/model/selectors/mapperBrigades";
import type { Brigade } from "@/entities/brigades/types/brigades.dto";
import { personsReplacementMapper } from "@/entities/personReplacement/model/selector/selectorPersonReplacement";
import type { PersonReplacementMapper } from "@/entities/personReplacement/types/personReplacement.dto";
import { personsMapper } from "@/entities/persons/model/selector/selectorPersons";
import type { Persons } from "@/entities/persons/types/persons.dto";
import { shiftsMapper } from "@/entities/shifts/model/selector/selectorShifts";
import type { Shift, SortShift, SortShiftDay } from "@/entities/shifts/types/shifts.dto";
import { NO_BRIGADE, PERSON_PROBLEMS_RED, PERSON_PROBLEMS_YELLOW } from "@/global/variables/variablesGlobal";
import { createSelector } from "@reduxjs/toolkit";


export const brigadesArr = createSelector(
  
  brigadesMapper,

  (brigades): Brigade[] => {

    const sortBrigades = [...(brigades ?? [])].sort((a, b) => a.number_brigade - b.number_brigade);

    return sortBrigades;

  }

)

export const personsMap = createSelector(
    
    personsMapper,

    (persons): Map<string, Persons[]>  => {

        const arrSort = [...persons].sort((a, b) => (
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

export const shiftMap = createSelector(

  shiftsMapper,

  (shifts) => {

    const map = new Map<string, Shift[]>();

    shifts.forEach((s) => {

      if(!map.has(s.brigade_id)){

        map.set(s.brigade_id, [])

      }

      map.get(s.brigade_id)!.push(s)

    })

    return map;

  }

)

export const personsReplacementArr = createSelector(

    personsReplacementMapper,

    (replacement) => {

        return [...replacement];
    }

)

// чтобы при нажатии на день в календаре того же месяца не происходили вычисления двух следующих селекторов 
// если только пользователь выберит другой месяц, то тогда будет персчет двух следующих селекторов
const dateStore = createSelector(

  (state: RootState) => state.date.day,

  (day) => {
    
    return day.slice(0,7);

  }

);

// это чтобы нормолизовать дату из бд 2026-01-01 
// вызываем toDateKey чтобы получить время 00:00 и все стабильно было 
function toDateKey(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function checkPersonProblems(
  person: Persons,
  currentDateString: string,
): Persons {

  

  const redAlarm = [...person.redAlarm];
  const yellowAlarm = [...person.yellowAlarm];

  const currentDate = new Date(currentDateString);

  // создаем дату на 7 дней больше
  const sevenPlusDays = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate() + 7
  );

  const sevenPlusDaysString = `${sevenPlusDays.getFullYear()}-${String(sevenPlusDays.getMonth()+1).padStart(2,'0')}-${String(sevenPlusDays.getDate()).padStart(2,'0')}`;

  if (person.id === '8049f48a-777c-403a-a0ad-a62c6e52e68a') {
    console.log('Сотрудник:', {
        id: person.id,
        study_start: person.study_start,
        study_end: person.study_end,
        yellowAlarm: person.yellowAlarm,
        currentDateString,
        sevenPlusDaysString
    });
}

  if (
    person.vacation_start && 
    person.vacation_end && 
    currentDateString >= person.vacation_start && 
    currentDateString <= person.vacation_end
  ) {
    redAlarm.push(PERSON_PROBLEMS_RED.VACATION);
  }

  if (
    person.sick_start && 
    person.sick_end && 
    currentDateString >= person.sick_start && 
    currentDateString <= person.sick_end
  ) {
    redAlarm.push(PERSON_PROBLEMS_RED.SICK);
  }

  if (
    person.study_start && 
    person.study_end && 
    currentDateString >= person.study_start && 
    currentDateString <= person.study_end
  ) {
    redAlarm.push(PERSON_PROBLEMS_RED.STUDY);
  }

  if (
    person.vacation_start && 
    person.vacation_start > currentDateString && 
    person.vacation_start <= sevenPlusDaysString
  ) { 
    yellowAlarm.push(PERSON_PROBLEMS_YELLOW.VACATION);
  }

  if (
    person.study_start && 
    person.study_start > currentDateString && 
    person.study_start <= sevenPlusDaysString
  ){
     yellowAlarm.push(PERSON_PROBLEMS_YELLOW.STUDY);
  }

  return { ...person, redAlarm, yellowAlarm };

}

// вычисляем на один месяц расписание для каждой бригады
export const createMonthShift = createSelector(
  
  brigadesArr,
  shiftMap,
  dateStore,
  personsMap,
  personsReplacementArr,
  personsMapper,

  (brigades, shift, monthSelected, persons, personReplacement, personsM): SortShiftDay[] => {

    const result: SortShiftDay[] = [];

    // берем дату из стора 
    // и вытаскивает год и месяц
    // ВАЖНО: месяц приходит с числом как в нашем календаре 
    //        то есть Октябрь в календаре = 10 и приходит из стора 10
    const [year, month] = monthSelected.split("-").map(Number);

    // узнаем количество дней в месяце
    const daysInMonth: number = new Date(year, month, 0).getDate();

    // создаем дату сегодняшнего дня
    // если в календаре 2026-10-18 то и тут будет такая же дата
    const todayDate: Date = new Date();
    const todayDateString = `${todayDate.getFullYear()}-${String(todayDate.getMonth()+1).padStart(2,'0')}-${String(todayDate.getDate()).padStart(2,'0')}`;

    // для бригады составляем на каждый день распиание
    for(let day = 1; day <= daysInMonth; day++){

      // создаем дату на конкретный день по которому итерируемся
      const currentDate = new Date(year, month - 1, day);

      // создаем из этой даты две строчные даты где
      // первая в формате 2026-10-10
      // вторая русская 10-10-2026
      const currentDateString = `${currentDate.getFullYear()}-${String(currentDate.getMonth()+1).padStart(2,'0')}-${String(currentDate.getDate()).padStart(2,'0')}`;
      const dateRussian = `${String(currentDate.getDate()).padStart(2,'0')}-${String(currentDate.getMonth()+1).padStart(2,'0')}-${currentDate.getFullYear()}`;

      // создаем день недели
      const weekday: string = new Intl.DateTimeFormat('ru-RU', { weekday: 'short' }).format(currentDate);

      const shifts: SortShift[] = [];
      const personsWithoutBrigade: Persons[] = [...(persons.get(NO_BRIGADE.id) ?? [])];

      const removedPersons = new Map<string, number>();

      brigades.forEach((brigade) => {

        // проверка что есть дата начала первого дня смены
        if (!brigade.cycle_start_date) return;

        // берем дату начала первого дня смены 
        // которая пришла из бд и переводим ее в локальную дату
        // где есть год, месяц, день, а всё остальное по нулям
        // это для безопасности 
        const baseDate: Date = toDateKey(new Date(brigade.cycle_start_date));

        // берем массив смен из бд
        // бд дает в хаотичном состоянии поэтому
        // сортируем по index это поле обязательное в бд
        const brigadePattern: Shift[] = [...(shift.get(brigade.id) ?? [])].sort((a, b) => a.day_index - b.day_index);

        if(brigadePattern.length === 0) return;

        // Вычисляем, сколько полных дней прошло между началом цикла бригады
        // (baseDate) и текущим днём расписания (currentDate).
        // Если currentDate позже baseDate, diff будет положительным;
        // если даты совпадают — 0; если currentDate раньше baseDate — отрицательным.
        // Допустим, baseDate — это 10 октября, дата начала цикла бригады.
        // currentDate	diff	Что происходит
        // 8 октября	-2	Пропускаем день через continue
        // 9 октября	-1	Пропускаем день через continue
        // 10 октября	0	Продолжаем вычисления
        // 11 октября	1	Продолжаем вычисления
        // 12 октября	2	Продолжаем вычисления
        const diff = Math.floor(
          (currentDate.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24)
        );

        // Если текущий день раньше даты начала цикла бригады,
        // пропускаем его: смены ещё не начались.
        if (diff < 0) return;

        // бесконечный цикл
        // Дата	     diff diff % 4	Индекс смены
        // 10 октября	0	   0	       0 — первая
        // 11 октября	1	   1	       1 — вторая
        // 12 октября	2	   2	       2 — третья
        // 13 октября	3	   3	       3 — четвёртая
        // 14 октября	4	   0	       0 — первая
        // 15 октября	5	   1	       1 — вторая
        const template: Shift = brigadePattern[diff % brigadePattern.length];

        const normalizedCode = template.code === 'O' ? 'О' : template.code;

        // Получаем основной состав бригады, закреплённый начальником установки.
        // Временные замены не изменяют основной состав(только эту переменную изменим в дальнейшем тут),
        // после отсутствия человек возвращается в эту бригаду.
        let personsOnThisDay: Persons[] = [...(persons.get(brigade.id) ?? [])];

        // Получим все замены именно в этот день и именно для этой бригады по которой сейчас идем
        // replacement.personWhoWasReplacedBrigadeId это ID бригады сотрудника, которого заменяют
        const dayReplacements: PersonReplacementMapper[] = personReplacement.filter(

          (replacement) => {
            
            const date = new Date(replacement.date);

            const dateString = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
            
            return (
              dateString === currentDateString &&
              replacement.personWhoWasReplacedBrigadeId === brigade.id
            );

          }
        );

        // Убираем того человека, 
        // кого заменяют, 
        // только если найдены замены
        if (dayReplacements.length > 0) {

          dayReplacements.forEach((replacement) => {

            // Удаляем того, кого заменяют, но
            // допустим у нас в массиве один и тот же оператор находится дважды 
            // потому что он вышел на два блока и 
            // если просто filtter оставить то он удалит вообще всего сотрудника две его позиции
            // тогда находим самый первый его индекс 
            const personIndex: number = personsOnThisDay.findIndex(
              (person) => person.id === replacement.personWhoWasReplacedId
            );

            // Тут берем и точечно удаляем человека по индексу
            if (personIndex !== -1) {

              personsOnThisDay.splice(personIndex, 1);

              if (replacement.personWhoWasReplacedId !== null) {

                removedPersons.set(

                  replacement.personWhoWasReplacedId,
                  (removedPersons.get(replacement.personWhoWasReplacedId) ?? 0) + 1

                );

              }

            }

            // Находим заменяющего
            const replacementPerson: Persons | undefined = [...persons.values()]
              .flat()
              .find((person) => person.id === replacement.personReplacedId)
            ;

            // Добавляем заменяющего
            if (replacementPerson) {

              personsOnThisDay.push({
                  ...replacementPerson,
                  brigade_id: brigade.id,
                  brigade_name: {
                    number_brigade: brigade.number_brigade,
                  }
              });

            }

          });

        }

        const personsStatus: Persons[] = personsOnThisDay.map((person) =>
          checkPersonProblems(person, currentDateString)
        );

        //для отображения цвета
        //если день прошел то серый
        //если сегодняшний или будующий то синий
        const isFutureDate: boolean = todayDateString <= currentDateString;
        const isToday: boolean = currentDateString === todayDateString;
        const isPastDate: boolean = currentDateString < todayDateString;
      
        //Если в бригаде меньше 7 человек, то это true
        //и покажем в интерфейсе сколько человек не хваатает 
        const notHuman: boolean = personsOnThisDay.length < 7;
        const howManyNotHuman: number = 7 - personsOnThisDay.length;

        const hasRedAlarm: boolean =
          isFutureDate &&
          (
              personsStatus.length < 7 ||
              personsStatus.some(person => person.redAlarm.length > 0)
          )
        ;

        const hasYellowAlarm: boolean =
          isFutureDate &&
          personsStatus.some(person => person.yellowAlarm.length > 0)
        ;
        
        shifts.push({

          id: `${currentDateString}-${brigade.id}`,

          date: currentDateString,
          russianDate: dateRussian,

          brigade: brigade,
          peopleOnThisDay: personsStatus,

          code: normalizedCode,
          label: template.label,

          startTime: template.start_time?.slice(0, 5) ?? null,
          endTime: template.end_time?.slice(0, 5) ?? null,
          
          isFutureDate,
          isPastDate,
          isToday,

          notHuman,
          howManyNotHuman,
          weekday,
          hasRedAlarm,
          hasYellowAlarm,
          color: template.color,

        });


      })

      // Проверяем есть ли какие-либо замены конкретно в этот день по которому идем 
      const dayReplacements: PersonReplacementMapper[] = personReplacement.filter((replacement) => {

        const date = new Date(replacement.date);

        const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

        return dateString === currentDateString;

      });

      // Если на этот день нету замен, то отдаем людей без бригады
      // если есть замены, то надо понять кого надо удалить из бригады "Без Бригады", потому что теперь он заменяет кого то и имеет бригаду
      const personsWithoutBrigadeOnThisDay = dayReplacements.length === 0
        ? personsWithoutBrigade
        : personsWithoutBrigade.filter(
          (person) => {

            const replacementCount: number = dayReplacements.filter(
              (replacement) => replacement.personReplacedId === person.id
            ).length;

            const removedCount: number = removedPersons.get(person.id) ?? 0;

            return replacementCount <= removedCount;
          }
        )
      ;

      // Проверка сотрудников без бригады, есть ли какие-либо ошибки в этот день
      const personsWithoutBrigadeStatus: Persons[] = personsWithoutBrigadeOnThisDay.map((person) =>
        checkPersonProblems(person, currentDateString)
      );

      const allPeople = [
        ...shifts.flatMap((shift) => shift.peopleOnThisDay),
        ...personsWithoutBrigadeOnThisDay
      ]

      const personsReplaced: Persons[] = personsM.filter((person) => {

          const personHasBrigade = shifts.some(
              (shift) => shift.brigade.id === person.brigade_id
          );

          if (!personHasBrigade) return false;

          return !allPeople.some(
              (personOnThisDay) => personOnThisDay.id === person.id
          );

      }).map((person) => ({
          ...person,
          isReplaced: true
      }));

      const personsReplacedWithStatus: Persons[] = personsReplaced.map((person) => 
        checkPersonProblems(person, currentDateString)
      );


      // Результат за этот день
      result.push({
        date: currentDateString,
        shifts,
        personsWithoutBrigade: personsWithoutBrigadeStatus,
        personsRemovedFromBrigade: personsReplacedWithStatus
      });

    }

    return result;

})

export const sortShiftMap = createSelector(

  createMonthShift,

  (shifts): Map<string, SortShiftDay> => {

    const map = new Map<string, SortShiftDay>();

    const order = { "Н": 0, "У": 1, "В": 2, "О": 3 };

    for (const day of shifts) {

      const sorted = [...day.shifts].sort((a, b) => {

        return order[a.code as "Н" | "У" | "В" | "О"] -
               order[b.code as "Н" | "У" | "В" | "О"];

      });

      map.set(day.date, {
        ...day,
        shifts: sorted
      });

    }

    return map;

  }

);