import { useContext } from "react";
import { MusicContext } from "./Context";
import "./clone.css";

export default function Player() {
  const { currentSong } = useContext(MusicContext);

  if (!currentSong)
    return <div className="player player-empty">Select a song to play</div>;

  return (
    <div className="player">
      <div className="player-song">
        <p className="player-title">{currentSong.title}</p>
        <p className="player-artist">{currentSong.artist}</p>
      </div>
    </div>
  );
}
