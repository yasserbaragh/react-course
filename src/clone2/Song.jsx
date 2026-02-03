import React, { useContext } from 'react'
import { ContextM } from './ContextMusic'

export default function Song() {
    const {selectedSong} = useContext(ContextM)
    return (
        selectedSong ? (
            <div style={{backgroundColor: selectedSong.color}}>
                <h2>{selectedSong.title}</h2>
                <p>{selectedSong.artist}</p>
            </div>
        ) : (
            <div>
                <p>Select a song to play</p>
            </div>
        )
    )
}
