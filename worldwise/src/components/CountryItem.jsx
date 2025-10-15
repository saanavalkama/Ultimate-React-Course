import styles from '../styling/CountryItem.module.css'

export default function CountryItem({country}){
    return(
        <li className={styles.countryItem} >
            <span>{country.emoji}</span>
            <span>{country.country}</span>
        </li>
    )
}