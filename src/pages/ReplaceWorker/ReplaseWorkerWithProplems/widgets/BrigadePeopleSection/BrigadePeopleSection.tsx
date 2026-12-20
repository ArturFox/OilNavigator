import { WorkItemCardFactory } from '@/shared/ui/WorkerItemCard/WorkItemCardFactory';
import styles from './BrigadePeopleSection.module.scss';
import type { BrigadePeopleSectionProps } from '@/pages/ReplaceWorker/ReplaseWorkerWithProplems/widgets/BrigadePeopleSection/types/typesBrigadePeopleSection';

export function BrigadePeopleSection(
    {

        // массив людей бригады
        brigade,

        // навзание бригады
        brigadeName,

        // нужен id пользователя которого меняют
        // чтобы убрать его из списка (на кого будут менять)
        // менять себя на себя не коректно
        personIdParam,

        // передает в каточку get и set чтобы
        // когда пользователь нажал в по своей карточке кнопку "применить" 
        // кнопка стала синяя и id пользователя перешло в это состояниее get
        selectNewWorker,
        setSelectNewWorker,

        howManyDublicatePerson
        
    }: BrigadePeopleSectionProps
) {

    return (

        <section
            className={styles['brigadePeopleSection']}
        >

            <h3
                className={styles['title']}
            >
                <span>

                    {brigadeName}

                </span>
            </h3>

            {brigade.people
                .filter((person) => person.id !== personIdParam)
                .map((person, index) => {

                    const isDublicatePerson =
                        howManyDublicatePerson > 0 &&
                        person.id === selectNewWorker?.id &&
                        brigade.brigadeId === selectNewWorker?.brigadeId &&
                        index === selectNewWorker?.index
                    ;

                    if (isDublicatePerson) {
                        return WorkItemCardFactory.workItemCardActioDublicatenOneProblem({
                            id: person.id,
                            brigadeId: brigade.brigadeId,
                            index,

                            name: person.name,
                            surname: person.surname,
                            otherSurname: person.other_surname,

                            job_title: person.job_title,
                            block: person.block,
                            discharge: person.discharge,
                            avalibleBlocks: person.he_can ?? [],
                            numberBrigade: person.brigade_name?.number_brigade ?? 'Бригада не обнаружена',

                            objectSelectUser: selectNewWorker,
                            onObjectSelectUser: setSelectNewWorker,

                            redAlarm: person.redAlarm,
                            yellowAlarm: person.yellowAlarm,

                            howManyDublicatePerson: howManyDublicatePerson + 1
                        });
                    }

                    return WorkItemCardFactory.workItemCardActionOneProblems({
                        id: person.id,
                        brigadeId: brigade.brigadeId,
                        index,

                        name: person.name,
                        surname: person.surname,
                        otherSurname: person.other_surname,

                        job_title: person.job_title,
                        block: person.block,
                        discharge: person.discharge,
                        avalibleBlocks: person.he_can ?? [],
                        numberBrigade: person.brigade_name?.number_brigade ?? 'Бригада не обнаружена',

                        objectSelectUser: selectNewWorker,
                        onObjectSelectUser: setSelectNewWorker,

                        redAlarm: person.redAlarm,
                        yellowAlarm: person.yellowAlarm
                    });

                }
            )}

        </section>

    );

}