import { useRef } from "react";
import { useState } from "react";
import MusicGrid from "./components/MusicGrid";
import { useEffect } from "react";

function App() {
  
  const [songs , setSongs] = useState([])
  const [loading , setLoading] = useState(true)

  const currentAudioRef = useRef(null)
  const [searchTerm, setSearchTerm] = useState('ap dilloh')

  const [debouncedTerm, setDebouncedTerm] = useState(searchTerm)

  const  [playingSong , setPlayingSong] = useState(null)

  function playSong(preview){
    if(currentAudioRef.current){
      currentAudioRef.current.pause()
    }

    const audio = new Audio(preview)
    audio.play()
    currentAudioRef.current = audio
    setPlayingSong(preview);

    audio.onended = () => {
      setPlayingSong(null);
    };

  }

  function onPause(){
    if(!currentAudioRef.current){
      return
    }
    currentAudioRef.current.pause()
    setPlayingSong(null);
  }

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedTerm(searchTerm)
    }, 500);

    return () => clearInterval(timerId)
  }, [searchTerm])

  // useEffect(()=> {
  //   const fetchSongs = async () => {
  //     try{
  //       const response = await fetch(`https://itunes.apple.com/search?term=${debouncedTerm}&limit=20&entity=song`)
  //       console.log(response.json())

  //       const data = await response.json()

  //       console.log(data.results)

  //       setSongs(data.results)
  //     } catch(err){
  //       console.log("Error is: ", err)
  //     }
  //     finally{
  //       setLoading(false)
  //     }
  //   }
  //   fetchSongs();
  // },[debouncedTerm])

  useEffect(()=>{
    const fetchSongs = async () => {
      try{
        const response = await fetch(
          `/itunes/search?term=${debouncedTerm}&limit=50&entity=song`
        );
        
        const data = await response.json()
        console.log(data.results)
        setSongs(data.results)
    } catch(err){
      console.log("Error is ", err)
    } finally{
      setLoading(false)
    }
    };
    fetchSongs();
  },[debouncedTerm])


  return (
    <>
    <div>
    <label htmlFor="">Search :</label>
      <input
        type="text"
        placeholder="search here"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ width: "120px" , padding: "4px", borderRadius: "15px", marginTop: "40px" , marginLeft: "10px"}}
      />
    </div>
      <h1>Music</h1>
      {loading ? (
        <h1>Loading songs for you </h1>
      ) : (
        <MusicGrid songsArray={songs} onPlay={playSong} onPause={onPause} playingSong={playingSong} />
      )}
    </>
  );
}

export default App;
