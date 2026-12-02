import { useContext } from 'react'
import styles from './FilterBlock.module.css'
import { FilterContext } from '../../contexts/FilterContext'

export const FilterBlock = ({
    categories,
    name,
    type
}) => {
    const {
        selectedSpecialization,
        setSelectedSpecialization,
        selectedSkills,
        setSelectedSkills,
        selectedComplexity,
        setSelectedComplexity,
        selectedRate,
        setSelectedRate
    } = useContext(FilterContext)

    let selectedValues
    let setSelectedValues

    switch (type) {
        case 'specializations':
            selectedValues = selectedSpecialization
            setSelectedValues = setSelectedSpecialization
            break

        case 'skills':
            selectedValues = selectedSkills
            setSelectedValues = setSelectedSkills
            break

        case 'complexity':
            selectedValues = selectedComplexity
            setSelectedValues = setSelectedComplexity
            break

        case 'rate':
            selectedValues = selectedRate
            setSelectedValues = setSelectedRate
            break

        default:
            selectedValues = []
            setSelectedValues = () => { }
    }

    const handleSelect = value => {
        setSelectedValues(prev => {
            if (prev.includes(value)) {
                return prev.filter(item => item !== value)
            }

            return [...prev, value]
        })
    }

    return (
        <div>
            <p className={styles.title}>{name}</p>

            <div className={styles.container}>
                {categories.map(item => {
                    const value = item.id ?? item
                    const title = item.title ?? item

                    const isSelected = selectedValues.includes(value)

                    return (
                        <button
                            key={value}
                            onClick={() => handleSelect(value)}
                            className={`${styles.filterItem} ${isSelected
                                ? styles.activeItem
                                : ''
                                }`}
                        >
                            {title}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}