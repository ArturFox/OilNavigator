import styles from './Brigade.module.scss';

interface BrigadeProps {
    numberBrigade: number | string;
}

export function Brigade(
    {
        numberBrigade
    }: BrigadeProps
) {

    return (

        <div className={styles['modal__blockInfo']}>

            <h5 className={styles['modal__nameCategory']}>
                Бригада:
            </h5>

            <span>
                {typeof numberBrigade === 'number'
                    ? `Бригада ${numberBrigade}`
                    : numberBrigade
                }
            </span>

        </div>

    )
}