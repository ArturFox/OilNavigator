import styles from './WorkerReplaceBlockWithOutProblems.module.scss';
import { NewWorkerCard } from '@/shared/ui/WorkerReplace/WorkerReplaceBlockWithOutProblems/widgets/NewWorkerCard/NewWorkerCard';
import { CurrentWorkerCard } from '@/shared/ui/WorkerReplace/WorkerReplaceBlockWithOutProblems/widgets/CurrentWorkerCard/CurrentWorkerCard';
import type { WorkerReplaceBlockWithOutProblemsProps } from '@/shared/ui/WorkerReplace/WorkerReplaceBlockWithOutProblems/types/typesWorkerReplaceBlockWithOutProblems';

export function WorkerReplaceBlockWithOutProblems (
    {
        newWorker,   
    }:WorkerReplaceBlockWithOutProblemsProps
) {

    return(

        <section
            className={`
                ${styles["replaceWorkerProcess"]}
                 
            `}
        >
            
            <CurrentWorkerCard
                objectSelectUser={newWorker?.objectSelectUser ?? null}
            />
             
            <NewWorkerCard
                id={newWorker?.id ?? null}
                name={newWorker?.name ?? null}
                surname={newWorker?.surname ?? null}
                otherSurname={newWorker?.otherSurname ?? null}
                numberBrigade={newWorker?.numberBrigade ?? null}
                jobTitle={newWorker?.jobTitle ?? null}
                block={newWorker?.block ?? null}
                discharge={newWorker?.discharge ?? null}
                avalibleBlocks={newWorker?.avalibleBlocks ?? null}
                objectSelectUser={newWorker?.objectSelectUser ?? null}
                setApply={newWorker?.setApply ?? (() => {})}
                isLoadingNewWorkerCardProps={newWorker?.isLoadingNewWorkerCardProps ?? false}
            />

        </section>
    )
}