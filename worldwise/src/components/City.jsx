import { useParams, useSearchParams } from "react-router-dom"

export default function City(){

  const id = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  
  const lat = searchParams.get("lat")
  const lng = searchParams.get("lng")

  return(
    <div>
        <h1>city name</h1>
        <p>{lat} {lng}</p>
    </div>
  )
}