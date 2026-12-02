import { FilterProvider } from '../../contexts/FilterContext'
import { Parameters } from '../Parameters/Parameters'
import { Questions } from '../Questions/Questions'
import styles from './Main.module.css'

export const Main = () => {

    return (
        <main className={styles.main}>
            <FilterProvider>
                <Questions />
                <Parameters />
            </FilterProvider>
        </main>
    )
}