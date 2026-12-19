import type { Persons } from "@/entities/persons/types/persons.dto";

type IdSelectedUser = {
    id: string;
    brigadeId: string;
    index: number;
};

export interface BrigadePeopleSectionProps {
    
    personIdParam: string | null
    
    brigade: {
        people: Persons[];
        brigadeId: string;
    };

    brigadeName: string;

    selectNewWorker: IdSelectedUser | null;
    setSelectNewWorker: React.Dispatch<
        React.SetStateAction<IdSelectedUser| null>
    >;

    howManyDublicatePerson: number;
}