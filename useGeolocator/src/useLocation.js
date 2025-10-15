import { useState } from "react"

export function useLocation(){
  const [location, setLocation] = useState(null)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  function getPosition(){
    setIsLoading(true)
    if(!navigator.geolocation){
        setError("Geolocation is not supported by your browser")
        setIsLoading(false)
    }
    
    navigator.geolocation.getCurrentPosition((position)=>{
        setLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude
        })
        setIsLoading(false)
        }, (err)=>{
          setError(err.message)
          setIsLoading(false)
        }
    )
  }
    
    

  return {location, error, isLoading, getPosition}
}