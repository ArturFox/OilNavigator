import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import styles from './ReplaseWorker.module.scss';
import { WorkerReplaceFactory } from '@/shared/ui/WorkerReplace/WorkerReplaceFactory';
import { useGetPesonsQuery } from '@/entities/persons/api/getPersons';
import { useGetBrigadesQuery } from '@/entities/brigades/api/getBrigades';
import { useGetPersonReplacementQuery } from '@/entities/personReplacement/api/getPersonReplacement';
import { useGetShiftsQuery } from '@/entities/shifts/api/getShifts';
import { LayoutFactory } from '@/shared/ui/Layout/LayoutFactory';
import type {  SortShift, SortShiftDay } from '@/entities/shifts/types/shifts.dto';
import { sortShiftMap } from '@/pages/Home/adminPage/model/selectorsAdminPage';
import { BrigadePeopleSection } from '@/pages/ReplaceWorker/ReplaseWorkerWithProplems/widgets/BrigadePeopleSection/BrigadePeopleSection';
import type { Persons } from '@/entities/persons/types/persons.dto';
import { useSelectedWorkerReplace } from '@/pages/ReplaceWorker/ReplaseWorkerWithProplems/hooks/useSeletedWorkerReplace';
import { FiltersFactory } from '@/shared/ui/Filters/FiltersFactory';
import { brigadesSort, brigadesWithPeopleForSelectedDay, filterOptionsSelectorReplaseWorkerWithProplems } from '@/pages/ReplaceWorker/ReplaseWorkerWithProplems/model/modelReplaseWorkerWithProblems';
import { useFilteredPeopelSort } from '@/pages/ReplaceWorker/ReplaseWorkerWithProplems/hooks/useFilteredPeopelSort';

export function ReplaseWorkerWithProplems () {

    // Получаем параметры из url
    const [searchParams] = useSearchParams();

    // Получаем id человека которого надо заменить, но
    // может быть и null если надо добавить недостоющего человека
    const personIdParam: string | null = searchParams.get("personId") === "null"
        ? null
        : searchParams.get("personId")
    ;

    // Обязательно id бригады, в какой бригаде будет замена
    const brigadeIdParam: string | null = searchParams.get("brigadeId");

    // Обязательно дата замены
    const dateStore: string = searchParams.get("date") ?? '';

    // вызываем API хуки 
    const personsQuery = useGetPesonsQuery();
    const brigadesQuery = useGetBrigadesQuery();
    const personsReplacementQuery = useGetPersonReplacementQuery();
    const shiftsQuery = useGetShiftsQuery();

    // Селекторы
    const shiftsMap: Map<string, SortShiftDay> = useSelector(sortShiftMap);
    const brigadesArr = useSelector(brigadesSort);
    const filterOptions = useSelector(filterOptionsSelectorReplaseWorkerWithProplems);
    const peopelSort = useSelector(brigadesWithPeopleForSelectedDay);

    // метод для хуков
    async function refetchData() {

        const queries = [
            personsQuery,
            brigadesQuery,
            personsReplacementQuery,
            shiftsQuery,
        ];

        await Promise.allSettled(
            queries.map((q) => {
                if (!q || q.isUninitialized || typeof q.refetch !== "function") {
                    return Promise.resolve();
                }
                return q.refetch() ?? Promise.resolve();
            })
        );
    }

    // Загрузка данных 
    const isLoading: boolean =
        personsQuery.isLoading ||
        brigadesQuery.isLoading ||
        shiftsQuery.isLoading ||
        personsReplacementQuery.isLoading
    ;

    // Российская дата
    const russianDate: string = `${dateStore.slice(8, 10)}-${dateStore.slice(5,7)}-${dateStore.slice(0,4)}`

    // Получаем смены по выбранному дню
    const shiftsToday: SortShiftDay | null = shiftsMap.get(dateStore) ?? null;

    // Ищем бригаду и пользователя которого выбрали под замену
    const currentBrigade: SortShift | null = shiftsToday?.shifts.find(
        shift => shift.brigade.id === brigadeIdParam
    ) ?? null;
    const currentWorkerWithProblems: Persons | null = currentBrigade?.peopleOnThisDay.find(
        person => person.id === personIdParam
    ) ?? null;

    // Хук для логики замены сотрудника: формирует объекты текущего и выбранного сотрудников,
    // управляет выбором сотрудника, применением замены и API-запросом.
    const {
        currentWorkerObj,
        newWorkerObj,
        isLoadingReplacePerson,
        isSelectedNewWorker,
        setIsSelectedNewWorker,
    } = useSelectedWorkerReplace({
        currentWorkerWithProblems,
        shiftsToday,
        isLoading,
        refetchData,
        personIdParam,
        brigadeIdParam,
        dateStore
    });

    const {
    
            filters,
            setFilters,
    
            filteredPeopelSort,
    
            isOpenModalFilters,
            setIsOpenModalFilters,
    
            applyFunctionFilters,
            resetFunctionFilters
    
        } = useFilteredPeopelSort({
            peopelSort
        })

    // Пока загружаются данные API показываем загрузку
    if (isLoading) {
        return (
            <div>
                грузится
            </div>
        );
    }

    // Проверяем наличие найденной бригады и сотрудника
    if (
        !currentBrigade ||
        !shiftsToday
    ) {
        return <div>Некорректные параметры страницы</div>;
    }
    
    return (

        <main
            className={styles["userChange"]}
        >

            <h4
                className={styles["userChange__title"]}
            >
                <span>
                    Замена сотрудника на: {russianDate}
                </span>       
            </h4>
            
            {WorkerReplaceFactory.workerReplaceBlockWithProblems({
                currentWorker: currentWorkerObj,
                newWorker: newWorkerObj
            })}

            {FiltersFactory.filterReplaceCoreStaff({

                isOpenModalFilterReplaceCoreStaff: isOpenModalFilters,
                setIsOpenModalFilterReplaceCoreStaff: setIsOpenModalFilters,

                filters: filters,
                setFilters: setFilters,

                brigades: brigadesArr,
                jobTitles: filterOptions.jobTitles,
                blocks: filterOptions.blocks,
                discharges: filterOptions.discharges,

                apply: applyFunctionFilters,
                reset: resetFunctionFilters
            })}

            {filteredPeopelSort.map((brigade) => {

                const brigadeName =
                    brigade.brigadeId === 'personReplaced'
                        ? 'Замененный человек'
                        : brigade.brigadeId === 'no_brigade'
                            ? 'Без бригады'
                            : shiftsToday?.shifts.find(
                                (shift) => shift.brigade.id === brigade.brigadeId
                            )?.brigade.name ?? '';

                return (
                    <BrigadePeopleSection
                        key={brigade.brigadeId}

                        personIdParam={personIdParam}

                        brigade={{
                            people: brigade.people
                        }}

                        brigadeName={brigadeName}

                        selectNewWorker={isSelectedNewWorker}
                        setSelectNewWorker={setIsSelectedNewWorker}
                    />
                );
            })}

            {isLoadingReplacePerson && 
                LayoutFactory.layoutSimpleBlackBackground({
                    isLoading: isLoadingReplacePerson
                })
            }

        </main>
    )
} 