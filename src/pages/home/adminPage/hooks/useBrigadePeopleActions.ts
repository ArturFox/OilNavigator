import type { Persons } from "@/entities/persons/types/persons.dto";
import type { SortShift } from "@/entities/shifts/types/shifts.dto";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface Props {
    shiftsWhoWorkToday: SortShift[]
}

export function useBrigadePeopleActions(
    {
        shiftsWhoWorkToday
    }: Props
) {

    const navigate = useNavigate();
    
    const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false);

    const searchSelectedPerson: Persons | null | undefined = selectedPersonId
        ? shiftsWhoWorkToday
            .flatMap((shift) => shift.peopleOnThisDay)
            .find((person) => person.id === selectedPersonId)
        : null
    ;

    const changePerson = (personId: string, brigadeId: string | null, startDate: string) => {

        if(!brigadeId){
            toast.error('При замене человека нету бригады')
            return
        }
        navigate(
            `/replaseWorker?personId=${personId}&brigadeId=${brigadeId}&date=${startDate}`
        )
    };

    const openModalDetail = (personId: string) => {
        setSelectedPersonId(personId);
        setIsDetailModalOpen(true);
    };

    const addPerson = (brigadeId: string | null, startDate: string) => {
        navigate(
            `/replaseWorker?personId=${null}&brigadeId=${brigadeId}&date=${startDate}`
        )
    };

    return {
        changePerson,
        openModalDetail,
        addPerson,
        isDetailModalOpen,
        setIsDetailModalOpen,
        searchSelectedPerson
    };
}