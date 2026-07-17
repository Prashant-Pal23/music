const MusicCard = ({singleSong, onPlay , onPause, playingSong}) => {

    const isPlaying = playingSong === singleSong.previewUrl;

    return (
        <>
            <div style={{ border: "1px solid #ccc", width: "160px", padding: "10px" , }}>
                <img src= {singleSong.artworkUrl100} width="160px" />
                <p>{singleSong.collectionName}</p>
                <p>{singleSong.artistName}</p>

                {isPlaying ? (
                <button onClick={onPause}>Pause</button>
            ) : (
                <button onClick={() => onPlay(singleSong.previewUrl)}>
                    Play
                </button>
            )}
            </div>    
        </>
    )
}

export default MusicCard;