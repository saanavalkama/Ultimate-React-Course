// "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=0&longitude=0"

import { useState, useEffect } from "react"
import styles from '../styling/Form.module.css'
import Button from "./Button"
import BackButton from "./BackButton"
import Message from './Message'
import Spinner from './Spinner'
import { useUrlPosition } from "../hooks/useURLPosition"
import {DayPicker} from 'react-day-picker'
import { useCities } from "../contexts/CitiesCotentext"
import { useNavigate } from "react-router-dom"



export default function Form(){

 function convertToEmoji(countryCode) {
    const codePoints = countryCode
      .toUpperCase()
      .split("")
      .map((char) => 127397 + char.charCodeAt());
    return String.fromCodePoint(...codePoints);
}


    const {createCity, isLoading} = useCities()
    const [lat, lng] = useUrlPosition()

    const navigate = useNavigate()

    const [cityName, setCityName] = useState('')
    const [country, setCountry] = useState('')
    const [date, setDate] = useState('')
    const [notes, setNotes] = useState('')
    const [emoji, setEmoji] = useState('')
    const [isLoadingGeocoding,setIsLoadingGeocoding] = useState(false)
    const [geocodingError, setGeocodingError] = useState('')

    const BASE_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client"

    console.log(date)

    useEffect(()=>{
      async function fetchCityData(){
        try{
          setIsLoadingGeocoding(true)
          setGeocodingError('')
          const res = await fetch(`${BASE_URL}?latitude=${lat}&longitude=${lng}`)
          if(!res.ok) throw  new Error("fetch failed")
          const data = await res.json()
          if(!data.countryCode){
            throw new Error("That doesn't seem to be a city. Click somewhere else")
          }
          setCityName(data.city || data.locality || "")
          setCountry(data.countryName)
          setEmoji(convertToEmoji(data.countryCode))
        } catch(err){
          console.log(err.message)
          setGeocodingError(err.message)
        } finally{
          setIsLoadingGeocoding(false)
        }
      }
      fetchCityData()
    },[lat,lng])

    async function handleSubmitForm(e){
      e.preventDefault()
      if(!cityName || !date){
        return
      }
      const newCity = {
        cityName,
        country,
        date,
        emoji,
        notes,
        position:{lat, lng}
      }

      await createCity(newCity)
      navigate("/app")
    }

    if(!lat || !lng){
      return <Message message="start by clicking somewhere on a map" />
    }

    if(geocodingError){
      return <Message message={geocodingError} />
    }

    if(isLoadingGeocoding){
      return <Spinner />
    }

    return(
      <form 
        className={`${styles.form} ${isLoading ? "loading" : ""}`} 
        onSubmit={handleSubmitForm}>
        <div className={styles.row}>
            <label>City name</label>
            <input
              value={cityName}
              onChange={(e)=>setCityName(e.target.value)}
            />
            <span className={styles.emoji}>{emoji}</span>
        </div>
        <div className={styles.row}>
            <label>When did you go to {cityName ? `${cityName}` : 'the city'}?</label>
            <input 
              value={date}
              disabled
            />
            <DayPicker
              mode="single"
              selected={date}
              onSelect={setDate}
            />
        </div>
        <div className={styles.row}>
            <label>Notes about your trip to {cityName ? `${cityName}` : 'the city'}</label>
            <textarea 
              value={notes}
              onChange={(e)=>setNotes(e.target.value)}
            />
        </div>
        <div className={styles.buttons}>
            <Button type="primary">Add</Button>
            <BackButton />
        </div>
      </form>
    )
}