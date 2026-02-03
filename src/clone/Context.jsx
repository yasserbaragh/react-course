import "./clone.css"

import React, { createContext, useState, useContext } from 'react';

export const MusicContext = createContext();

const initialState = {
  currentSong: null,
  songs: [
    { id: 1, title: "Midnight City", artist: "M83", color: "#ff5733" },
    { id: 2, title: "Starboy", artist: "The Weeknd", color: "#33ff57" },
    { id: 3, title: "Blinding Lights", artist: "The Weeknd", color: "#3357ff" },
  ],
};

function musicReducer(state, action) {
  switch (action.type) {
    case "SET_CURRENT_SONG":
      return {
        ...state,
        currentSong: action.payload,
      };

    case "ADD_SONG":
      return {
        ...state,
        songs: [...state.songs, action.payload],
      };

    default:
      return state;
  }
}


/**
 * 
 *  export function Context({ children }) {
  const [state, dispatch] = useReducer(musicReducer, initialState);

  return (
    <MusicContext.Provider
      value={{
        currentSong: state.currentSong,
        songs: state.songs,
        dispatch,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}


 onClick={() =>
              dispatch({ type: "SET_CURRENT_SONG", payload: song })
            }


            dispatch({
  type: "ADD_SONG",
  payload: {
    id: Date.now(),
    title: "Lose Yourself",
    artist: "Eminem",
    color: "#000000",
  },
});

 */

export function Context({ children }) {
  const [currentSong, setCurrentSong] = useState(null);

  return (
    <MusicContext.Provider value={{ currentSong, setCurrentSong }}>
      {children}
    </MusicContext.Provider>
  );
}