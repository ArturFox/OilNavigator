import { useState } from "react";

type IdSelectedUser = {
    id: string;
    brigadeId: string;
    index: number;
};

export function useSelectedWorker() {

    // состояние где хранится id человека 
    // на которого кликнул пользователь
    const [isSelectedNewWorker, setIsSelectedNewWorker] = useState<IdSelectedUser | null>(null);

    // Состояние для оправки API запроса на замену.
    // Когда пользователь выбрал оператора, который будет заменять,
    // то открывается доступ к кнопки "Применить" и при нажатии на нее меняется это состоянии 
    // и выполняется API запрос.
    const [apply, setApply] = useState<boolean>(false);

    // Состояние для подтверждения замены сотрудника,
    // который уже присутствует в выбранной бригаде.
    // Используется для отдельной обработки замены дубликата.
    const [isApplyReplaceDublicatePerson, setIsapplyReplaceDublicatePerson] = useState<boolean>(false);

    return {
        isSelectedNewWorker,
        setIsSelectedNewWorker,

        apply,
        setApply,

        isApplyReplaceDublicatePerson,
        setIsapplyReplaceDublicatePerson,
    };
}