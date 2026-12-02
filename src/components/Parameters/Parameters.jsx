import { useContext } from 'react'
import styles from './Parameters.module.css'
import search from '../../assets/search.svg'
import { FilterRequest } from '../FilterRequest/FilterRequest'
import { FilterBlock } from '../FilterBlock/FilterBlock'
import { FilterContext } from '../../contexts/FilterContext'

export const Parameters = () => {
    const { search: searchValue, setSearch } = useContext(FilterContext)

    return (
        <section className={styles.searchContainer}>
            <div className={styles.searchBar}>
                <img
                    className={styles.searchIcon}
                    src={search}
                    alt="Search Icon"
                />

                <input
                    className={styles.searchInput}
                    type="text"
                    placeholder="Введите запрос..."
                    value={searchValue}
                    onChange={event => setSearch(event.target.value)}
                />
            </div>

            <FilterRequest
                query="specializations"
                name="Специализация"
            />

            <FilterRequest
                query="skills"
                name="Навыки"
            />

            <FilterBlock
                categories={['1-3', '4-6', '7-8', '9-10']}
                name="Уровень сложности"
                type="complexity"
            />

            <FilterBlock
                categories={[1, 2, 3, 4, 5]}
                name="Рейтинг"
                type="rate"
            />
        </section>
    )
}