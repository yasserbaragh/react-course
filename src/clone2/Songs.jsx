import React, { useContext, useState } from 'react'
import { SONGS } from './data'
import { ContextM } from './ContextMusic'

export default function Songs({songs}) {
    const {setSelectedSong} = useContext(ContextM)
    return (
        <div>
            {songs.map((elt) => (
                <div key={elt.id} onClick={() => setSelectedSong(elt)}>
                    <h2>{elt.title}</h2>
                    <p>{elt.artist}</p>
                </div>
            ))}

            
        </div>
    )
}
