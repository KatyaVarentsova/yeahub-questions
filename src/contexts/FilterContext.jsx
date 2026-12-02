import { createContext, useState } from 'react'

export const FilterContext = createContext(null)

export const FilterProvider = ({ children }) => {
    const [selectedSpecialization, setSelectedSpecialization] = useState([])
    const [selectedSkills, setSelectedSkills] = useState([])
    const [selectedComplexity, setSelectedComplexity] = useState([])
    const [selectedRate, setSelectedRate] = useState([])
    const [search, setSearch] = useState('')

    return (
        <FilterContext.Provider
            value={{
                selectedSpecialization,
                setSelectedSpecialization,

                selectedSkills,
                setSelectedSkills,

                selectedComplexity,
                setSelectedComplexity,

                selectedRate,
                setSelectedRate,

                search,
                setSearch
            }}
        >
            {children}
        </FilterContext.Provider>
    )
}