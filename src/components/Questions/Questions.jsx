import { useContext, useEffect, useState } from 'react'
import styles from './Questions.module.css'
import { QestionItem } from '../QuestionItem/QuestionItem'
import { Pagination } from '../Pagination/Pagination'
import { FilterContext } from '../../contexts/FilterContext'

export const Questions = () => {
    const {
        selectedSpecialization,
        selectedSkills,
        selectedComplexity,
        selectedRate,
        search
    } = useContext(FilterContext)

    const [qestions, setQestions] = useState([])
    const [pages, setPages] = useState()
    const [currentPage, setCurrentPage] = useState(1)

    useEffect(() => {
        const getQestions = async () => {
            const url = new URL(
                'https://api.yeatwork.ru/questions/public-questions'
            )

            url.searchParams.set('page', currentPage)
            url.searchParams.set('limit', '10')

            if (selectedSpecialization.length) {
                url.searchParams.set(
                    'specializationId',
                    selectedSpecialization.join(',')
                )
            }

            if (selectedSkills.length) {
                url.searchParams.set(
                    'skills',
                    selectedSkills.join(',')
                )
            }

            if (selectedComplexity.length) {
                url.searchParams.set(
                    'complexity',
                    selectedComplexity.join(',')
                )
            }

            if (selectedRate.length) {
                url.searchParams.set(
                    'rate',
                    selectedRate.join(',')
                )
            }

            if (search.trim()) {
                url.searchParams.set(
                    'keywords',
                    search.trim()
                )
            }

            // console.log(url.toString())

            const response = await fetch(url)

            if (!response.ok) {
                throw new Error(`Ошибка сервера: ${response.status}`)
            }

            const resulte = await response.json()

            setPages(Math.ceil(resulte.total / 10))
            setQestions(resulte.data)
        }

        getQestions()
    }, [currentPage,
        selectedSpecialization,
        selectedSkills,
        selectedComplexity,
        selectedRate,
        search])

    return (
        <section className={styles.questionsContainer}>
            <div className={styles.titleContainer}>
                <h1 className={styles.title}>
                    Вопросы React, JavaScript
                </h1>
            </div>

            {qestions.length === 0 ?
                <div className={styles.emptyState}>К сожалению, По Вашему запросу ничего не найдено...</div>
                :
                <>
                    <ul className={styles.list}>
                        {qestions.map(question => (
                            <QestionItem
                                key={question.id}
                                question={question}
                            />
                        ))}
                    </ul>

                    <Pagination
                        pages={pages}
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                    />
                </>
            }



        </section>
    )
}