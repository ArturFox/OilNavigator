import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function useBrigadePeopleActions() {

    const navigate = useNavigate();
    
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
        console.log("Информация о человеке:", personId);
    };

    const addPerson = (brigadeId: string | null, startDate: string) => {
        navigate(
            `/replaseWorker?personId=${null}&brigadeId=${brigadeId}&date=${startDate}`
        )
    };

    return {
        changePerson,
        openModalDetail,
        addPerson
    };
}