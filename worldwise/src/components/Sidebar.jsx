import AppNav from "./AppNav"
import Logo from "./Logo"
import SidebarFooter from "./SidebarFooter"
import styles from '../styling/Sidebar.module.css'
import { Outlet } from "react-router-dom"

export default function Sidebar(){
  return(
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />
      <Outlet />
      <SidebarFooter />
    </div>
  )
}

