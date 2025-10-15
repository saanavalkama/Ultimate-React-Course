import { useLocation } from "./useLocation"
import { useState } from "react"

export default function App(){

  const [clicks, setClicks] = useState(0)

  const {location, error, isLoading, getPosition} = useLocation()

  function handleClick(){
    getPosition()
    setClicks((prev)=>prev+1)
  }
  
  return(
    <div>
      {error}
      <button onClick={handleClick}>Get my position</button>
      {isLoading ? <p>loading...</p> : <MapLink coords={location} />}
      <p>You have requested position {clicks} times</p>
    </div>)
}

function MapLink({coords}){
  const url = `https://www.google.com/maps/search/?api=1&query=${coords?.lat},${coords?.lon}`
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
       Your GPS position {coords?.lat} {coords?.lon} 
    </a>
  );
}
