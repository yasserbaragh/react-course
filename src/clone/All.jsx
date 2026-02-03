import React from 'react'
import { Context } from './Context'
import Music from './Music'
import Player from './Player'

export default function All() {
    return (
        <Context>
            <div style={{ backgroundColor: '#121212', color: 'white', minHeight: '100vh', fontFamily: 'sans-serif' }}>
                <Music />
                <Player />
            </div>
        </Context>
    )
}
