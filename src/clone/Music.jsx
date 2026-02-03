import { useContext } from "react";
import { MusicContext } from "./Context";
import "./clone.css";

const SONGS = [
  { id: 1, title: "Midnight City", artist: "M83", color: "#ff5733" },
  { id: 2, title: "Starboy", artist: "The Weeknd", color: "#33ff57" },
  { id: 3, title: "Blinding Lights", artist: "The Weeknd", color: "#3357ff" },
];



export default function Music() {
  const { setCurrentSong } = useContext(MusicContext);

  return (
    <div className="library">
      <h2 className="library-title">Your Library</h2>

      <div className="song-list">
        {SONGS.map(song => (
          <div
            key={song.id}
            className="song-row"
            onClick={() => setCurrentSong(song)}
          >
            <div className="song-info">
              <p className="song-title">{song.title}</p>
              <p className="song-artist">{song.artist}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
