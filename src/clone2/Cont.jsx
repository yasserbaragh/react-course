import React, { useState } from 'react'
import Songs from './Songs'
import { SONGS } from './data'
import Song from './Song'
import ContextMusic from './ContextMusic'
import "./a.css"

export default function Cont() {
    const [songs, setSongs] = useState(SONGS)
    return (
        <div className='container'>
            <ContextMusic>
                <Songs songs={songs} />
                <Song />
            </ContextMusic>
        </div>
    )
}
