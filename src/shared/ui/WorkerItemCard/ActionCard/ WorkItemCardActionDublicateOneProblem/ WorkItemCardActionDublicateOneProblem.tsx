import styles from './ WorkItemCardActionDublicateOneProblem.module.scss';
import { useState } from 'react';
import { ModalFactory } from '@/shared/ui/Modal/ModalFactory';
import { LayoutFactory } from '@/shared/ui/Layout/LayoutFactory';
import { Identity } from '@/shared/ui/WorkerItemCard/ActionCard/widgets/Identity/Identity';
import { AvailableBlocks } from '@/shared/ui/WorkerItemCard/ActionCard/widgets/AvailableBlocks/AvailableBlocks';
import { WorkInfo } from '@/shared/ui/WorkerItemCard/ActionCard/widgets/WorkInfo/WorkInfo';
import type { WorkItemCardActioDublicatenOneProblemProps } from '@/shared/ui/WorkerItemCard/ActionCard/ WorkItemCardActionDublicateOneProblem/types/types WorkItemCardActionDublicateOneProblem';

export function WorkItemCardActioDublicatenOneProblem (
    {
        id,
        brigadeId,
        index,

        name,
        surname,
        otherSurname,
        job_title,
        block,
        discharge,
        avalibleBlocks,
        numberBrigade,

        objectSelectUser,
        onObjectSelectUser,

        redAlarm,
        yellowAlarm,

        howManyDublicatePerson,

    }: WorkItemCardActioDublicatenOneProblemProps
){

    // для открытия модалки
    const [isOpenModalDetail, setIsOpenModalDetail] = useState<boolean>(false);

    // Если выбрали выбрали пользователя,
    // то в objectSelectUser.id находится его id
    // кнопка становиться синего цвета
    const isSelected: boolean =
    objectSelectUser !== null
        ? objectSelectUser.id === id &&
          objectSelectUser.brigadeId === brigadeId &&
          objectSelectUser.index === index
        : false;

    return (

        <li
            className={`
                ${styles["replaceWorkerItem"]}
                ${redAlarm.length > 0 && yellowAlarm.length === 0 && styles["replaceWorkerItem--redAlarm"]}
                ${yellowAlarm.length > 0 && redAlarm.length === 0 && styles["replaceWorkerItem--yellowAlarm"]}
                ${redAlarm.length > 0 && yellowAlarm.length > 0 && styles["replaceWorkerItem--bothAlarm"]}
                ${redAlarm.length === 0 && yellowAlarm.length === 0 && styles["replaceWorkerItem--success"]}
            `}
        >

            <Identity
                surname={surname}
                name={name}
                otherSurname={otherSurname}
                fontSizeNamePx={18}
                paddingLeftPx={10}
                paddingTopPx={5}
                heightPx={40}
                widthPercent={77}
            />
            
            <div
                className={styles["replaceWorkerItem__status"]}
            >

                <WorkInfo
                    fontSizeJobAndBlockPx={15}
                    fontSizeDischargePx={15}
                    job_title={job_title}
                    block = {block}
                    discharge = {discharge}
                    marginRightPx = {5}
                    gapPx={5}
                    widthPercent={65}
                />

                <AvailableBlocks
                    idPerson={id}
                    fontSizeTitle={15}
                    fontSizeBlocks={15}
                    he_can={avalibleBlocks}
                    widthPercent={35}
                />

            </div>

            <div
                className={styles["replaceWorkerItem__selectionButton"]}
            >
                <button
                    className={`
                        ${styles['replaceWorkerItem__selectionButton-button']}
                        ${isSelected && styles["replaceWorkerItem__selectionButton-button--selected"]}
                    `}
                    // если пользователь уже выбран, то ставим ему null
                    // если нет, то передаем его id
                    onClick={() => {
                        if (isSelected) {
                            onObjectSelectUser(null);
                        } else {
                            onObjectSelectUser({
                                id: id,
                                brigadeId: brigadeId,
                                index: index
                            });
                        }
                    }}
                >
                    {isSelected
                        ? 'Выбран'
                        : 'Выбрать'
                    }
                </button>
                
            </div>

            

            <div
                className={styles["replaceWorkerItem__detailsButton"]}
            >
                <button
                    className={styles["replaceWorkerItem__detailsButton-button"]}
                    onClick={() => setIsOpenModalDetail(!isOpenModalDetail)}
                >
                    Подробнее
                </button>
                
            </div>

            {howManyDublicatePerson > 1 && (
                <div
                    className={styles["replaceWorkerItem__duplicatePositions"]}
                >
                    {Array.from({ length: howManyDublicatePerson }, (_, index) => (

                        <div
                            key={index}
                            className={styles["replaceWorkerItem__duplicatePositions-item"]}
                        >
                            Замещаемая позиция {index + 1}
                        </div>

                    ))}
                </div>
            )}
            {isOpenModalDetail && 
                LayoutFactory.layoutCenterColumn({
                    isOpenModal: isOpenModalDetail,
                    onIsOpenModal: setIsOpenModalDetail,
                    children: (
                        ModalFactory.modalCenterDetailed({
                            name: name,
                            surname: surname,
                            otherSurname: otherSurname,
                            job_title: job_title,
                            block: block,
                            discharge: discharge,
                            avalibleBlocks: avalibleBlocks,
                            numberBrigade: numberBrigade
                        })
                    )
                })
            }

        </li>

    )

}