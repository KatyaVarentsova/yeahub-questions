import { useEffect, useState } from "react"
import styles from './FilterRequest.module.css'
import { FilterBlock } from "../FilterBlock/FilterBlock"

export const FilterRequest = ({ query, name }) => {
    const [categories, setCategories] = useState([])
    const [showAll, setShowAll] = useState(false)

    useEffect(() => {
        const getFilters = async () => {
            const url = new URL(`https://api.yeatwork.ru/${query}`)
            url.searchParams.set('limit', '10')

            const response = await fetch(url)

            if (!response.ok) {
                throw new Error(`Ошибка сервера: ${response.status}`)
            }

            const resulte = await response.json()
            setCategories(resulte.data)
            // console.log(resulte)
        }

        getFilters()
    }, [query])

    return (
        <div>
            <FilterBlock
                categories={showAll ? categories : categories.slice(0, 5)}
                name={name}
                type={query}
            />
            <button onClick={() => setShowAll(prev => !prev)}
                className={styles.showAllBtn}>{showAll ? 'Скрыть' : 'Посмотреть все'}</button>
        </div>
    )
}