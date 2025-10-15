import { NavLink } from "react-router-dom"
import styles from '../styling/PageNav.module.css'
import { Link } from "react-router-dom"
import Logo from "./Logo"


console.log(styles)

export default function PageNav(){
  return(
    <nav className={styles.nav}>
      <Logo />
        <ul className={styles.ul}>
        <li>
          <NavLink to="/product">Product</NavLink>
        </li>
        <li>
            <NavLink to="/pricing">Pricing</NavLink>
        </li>
        <li>
            <NavLink to="/login" className="link">Login</NavLink>
        </li>
      </ul>
    </nav>
  ) 
}