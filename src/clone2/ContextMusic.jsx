import React, { Children, createContext, useState } from 'react'

export const ContextM = createContext()
export default function ContextMusic({ children }) {

    const [selectedSong, setSelectedSong] = useState(null)
    return (
        <ContextM.Provider value={{selectedSong, setSelectedSong}}>
            {children}
        </ContextM.Provider>
    )
}
