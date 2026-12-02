import { useState } from 'react'
import styles from './QuestionItem.module.css'
import arrowDown from '../../assets/arrow-down.svg'

export const QestionItem = ({ question }) => {
    const [isOpen, setIsOpen] = useState(false)

    const onToggle = () => {
        setIsOpen(prev => !prev)
    }

    return (
        <li className={styles.questionContainer}>
            <div
                onClick={onToggle}
                className={styles.questionWrapper}
            >
                <span className={styles.question}>
                    {question.title}
                </span>

                <button
                    type="button"
                    className={styles.arrowBtn}
                >
                    <img
                        style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                        }}
                        src={arrowDown}
                        alt="Открыть ответ"
                    />
                </button>
            </div>

            {isOpen && (
                <div className={styles.questionBody}>
                    <div className={styles.badges}>
                        <span className={styles.badge}>
                            Рейтинг:
                            <span className={styles.badgeIcon}>
                                {question.rate}
                            </span>
                        </span>

                        <span className={styles.badge}>
                            Сложность:
                            <span className={styles.badgeIcon}>
                                {question.complexity}
                            </span>
                        </span>
                    </div>

                    <div
                        className={styles.answer}
                        dangerouslySetInnerHTML={{
                            __html: `<p>${question.shortAnswer}</p>`
                        }}
                    />
                </div>
            )}
        </li>
    )
}