import { useNavigate, useSearchParams } from "react-router-dom"

export default function Map(){

  const navigate = useNavigate()

  const [searchParams, setSearchParams] = useSearchParams()
  const lat = searchParams.get("lat")
  const lng = searchParams.get("lng")

  return(
    <div onClick={()=>navigate('form')}>
        <h1>{lat} and {lng}</h1>
    </div>   
  )
}