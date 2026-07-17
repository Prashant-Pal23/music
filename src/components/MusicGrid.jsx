import MusicCard from "./MusicCard";

function MusicGrid({songsArray, onPlay, onPause , playingSong}){
    return (
        <div style={{ display: "flex" , flexWrap: "wrap", gap: "20px", padding: "10px", justifyContent: "center"}}>
            { songsArray.map((song) => {
                return <MusicCard singleSong = {song} onPlay = {onPlay} onPause ={onPause} playingSong={playingSong}/>
            })}
        </div>
    )
}


export default MusicGrid;