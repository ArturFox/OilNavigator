import type { Persons } from "@/entities/persons/types/persons.dto";

type IdSelectedUser = {
    id: string;
};

export interface BrigadePeopleSectionProps {
    personIdParam: string | null
    
    brigade: {
        people: Persons[];
    };

    brigadeName: string;

    selectNewWorker: IdSelectedUser | null;
    setSelectNewWorker: React.Dispatch<
        React.SetStateAction<IdSelectedUser| null>
    >;
}