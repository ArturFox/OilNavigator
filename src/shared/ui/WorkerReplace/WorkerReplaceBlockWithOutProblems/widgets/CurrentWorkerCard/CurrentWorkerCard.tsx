import styles from './CurrentWorkerCard.module.scss';

type ObjectSelectUser = {
    id: string;
};

interface Props {
    objectSelectUser: ObjectSelectUser | null;
}

export function CurrentWorkerCard (
    {
        objectSelectUser
    }: Props
) {
    
    return (
        
        <article
            className={`
                ${styles["leftCard"]}
                ${styles["leftCard--notHuman"]}
                ${objectSelectUser && styles["leftCard--selected"]}
                 
            `}
        >
            
            <span className={styles["leftCard__titleNotHuman"]}>
                Человек отсутствует
            </span>
            
        </article>

    );

}
