import CityItem from "./CityItem"
import Message from "./Message"
import Spinner from "./Spinner"
import styles from '../styling/CityList.module.css'

export default function CityList({cities, isLoading, error}){

  if(isLoading) return <Spinner />

  if(!cities.length) return <Message message="Add your first city by clicking city on a map" />

  return(
    <ul className={styles.cityList}>
      {error && <p>{error}</p>}
      {cities.map(city => <CityItem key={city.id} city={city} />)}
    </ul>
  )
}