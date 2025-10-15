import icon from '../assets/icon.png'
import styles from '../styling/Logo.module.css'
import { Link } from 'react-router-dom'

export default function Logo(){
  return(
    <Link to="/">
    <p className={styles.p}> 
      <span><img src={icon} alt="logo" className={styles.logo} /></span>
      WorldWise
    </p>
    </Link>
  )
}

