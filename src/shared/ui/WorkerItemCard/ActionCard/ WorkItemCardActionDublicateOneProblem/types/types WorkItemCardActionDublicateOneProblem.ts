import type { Dispatch, SetStateAction } from 'react';

type ObjectSelectUser = {
    id: string;
    brigadeId: string;
    index: number;
};

export interface WorkItemCardActioDublicatenOneProblemProps {
    id: string;
    brigadeId: string;
    index: number;

    name: string;
    surname: string;
    otherSurname: string;

    job_title: string;
    block: string;
    discharge: number;
    avalibleBlocks: string[];
    numberBrigade: number | string;

    objectSelectUser: ObjectSelectUser | null;
    onObjectSelectUser: Dispatch<SetStateAction<ObjectSelectUser | null>>;

    redAlarm: string[];
    yellowAlarm: string[];

    howManyDublicatePerson: number;
}