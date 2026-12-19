
import type { Persons } from "@/entities/persons/types/persons.dto";
import { supabase } from "@/shared/api/supabase/client";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

type IdSelectedUser = {
    id: string;
    brigadeId: string;
    index: number;
};

interface Props {
    currentWorkerWithProblems: Persons | null;
    isLoading: boolean;

    newWorker: Persons | null;
    dublicatePerson: boolean;
    howManyDublicatePerson: number;

    isSelectedNewWorker: IdSelectedUser | null;
    setIsSelectedNewWorker: React.Dispatch<
        React.SetStateAction<IdSelectedUser | null>
    >;

    apply: boolean;
    setApply: React.Dispatch<React.SetStateAction<boolean>>;

    isApplyReplaceDublicatePerson: boolean;
    setIsapplyReplaceDublicatePerson: React.Dispatch<
        React.SetStateAction<boolean>
    >;

    brigadeIdParam: string | null;
    personIdParam: string | null;
    dateStore: string;
    refetchData: () => Promise<void>;
}

export function useSelectedWorkerReplace({
    currentWorkerWithProblems,
    isLoading,

    newWorker,
    dublicatePerson,
    howManyDublicatePerson,

    isSelectedNewWorker,
    setIsSelectedNewWorker,

    apply,
    setApply,

    isApplyReplaceDublicatePerson,
    setIsapplyReplaceDublicatePerson,

    brigadeIdParam,
    personIdParam,
    dateStore,
    refetchData,
}: Props) {

    const navigate = useNavigate();

    // Состояние загрузки замены
    const [isLoadingReplacePerson, setIsLoadingReplacePerson] = useState<boolean>(false);

    // Защита от повторных API-запросов
    const isRequestSent = useRef(false);

    // Текущий сотрудник, которого меняют
    const currentWorkerObj = !isLoading && currentWorkerWithProblems
        ? {
            id: currentWorkerWithProblems.id,

            name: currentWorkerWithProblems.name,
            surname: currentWorkerWithProblems.surname,
            otherSurname: currentWorkerWithProblems.other_surname,

            numberBrigade: currentWorkerWithProblems.brigade_name?.number_brigade ?? null,

            jobTitle: currentWorkerWithProblems.job_title,
            block: currentWorkerWithProblems.block,
            discharge: currentWorkerWithProblems.discharge,
            avalibleBlocks: currentWorkerWithProblems.he_can ?? [],
            objectSelectUser: isSelectedNewWorker,

            redAlarm: currentWorkerWithProblems.redAlarm ?? [],
            yellowAlarm: currentWorkerWithProblems.yellowAlarm ?? [],
        }
        : null
    ;

    // Новый сотрудник для карточки
    const newWorkerObj = newWorker
        ? {
            id: newWorker.id,
            name: newWorker.name,
            surname: newWorker.surname,
            otherSurname: newWorker.other_surname,

            numberBrigade: newWorker.brigade_name?.number_brigade ?? null,

            jobTitle: newWorker.job_title,
            block: newWorker.block,
            discharge: newWorker.discharge,
            avalibleBlocks: newWorker.he_can ?? [],

            objectSelectUser: isSelectedNewWorker,

            setApply: dublicatePerson
                ? setIsapplyReplaceDublicatePerson
                : setApply,

            redAlarm: newWorker.redAlarm ?? [],
            yellowAlarm: newWorker.yellowAlarm ?? [],
        }
        : null
    ;

    // Прокрутка страницы наверх при выборе сотрудника
    useEffect(() => {

        if (!isSelectedNewWorker) {
            return;
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });

    }, [isSelectedNewWorker]);

    // API-запрос для замены
    useEffect(() => {

        if (
            !apply ||
            !newWorker ||
            !brigadeIdParam ||
            isRequestSent.current
        ) {
            return;
        }

        isRequestSent.current = true;

        const selectedWorker = newWorker;

        async function updatePersonBrigade() {

            try {

                setIsapplyReplaceDublicatePerson(false);
                setIsLoadingReplacePerson(true);

                const { error } = await supabase
                    .from("person_replacements")
                    .insert({
                        date: dateStore,

                        person_who_was_replaced_id: personIdParam,
                        person_who_was_replaced_brigade_id: brigadeIdParam,

                        person_replaced_id: selectedWorker.id,
                        person_replaced_brigade_id: selectedWorker.brigade_id,
                    });

                if (error) {
                    throw error;
                }

                await refetchData();

                navigate("/");

                toast.success(
                    "Замена успешно применена"
                );

            } catch (error) {

                toast.error(
                    "Ошибка при добавлении замены"
                );

                console.error(
                    "Ошибка ",
                    error
                );

            } finally {

                setIsSelectedNewWorker(null);
                setIsLoadingReplacePerson(false);
                setApply(false);
                isRequestSent.current = false;

            }

        }

        updatePersonBrigade();

    }, [
        apply,
        newWorker,
        brigadeIdParam,
        personIdParam,
        dateStore,
        navigate,
        refetchData,
        setIsSelectedNewWorker,
        setIsapplyReplaceDublicatePerson,
        setApply,
    ]);

    return {
        currentWorkerObj,
        newWorkerObj,

        isLoadingReplacePerson,

        howManyDublicatePerson,

        isApplyReplaceDublicatePerson,
    };
}
