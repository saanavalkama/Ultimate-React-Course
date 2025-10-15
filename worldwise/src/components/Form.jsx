import { useState } from "react"
import styles from '../styling/Form.module.css'
import Button from "./Button"
import { useNavigate } from "react-router-dom"

export default function Form(){

    const navigate = useNavigate()

    const [cityName, setCityName] = useState('')
    const [country, setCountry] = useState('')
    const [date, setDate] = useState('')
    const [notes, setNotes] = useState('')

    return(
      <form className={styles.form}>
        <div className={styles.row}>
            <label>City name</label>
            <input
              value={cityName}
              onChange={(e)=>setCityName(e.target.value)}
            />
        </div>
        <div className={styles.row}>
            <label>When did you go to {cityName ? `${cityName}` : 'the city'}?</label>
            <input
              vlaue={date}
              onChange={(e)=>setDate(e.target.value)}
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
            <Button 
              type="back" 
              onClick={(e)=>{
                e.preventDefault()
                navigate(-1)
              }}>&larr; Back</Button>
        </div>
      </form>
    )
}