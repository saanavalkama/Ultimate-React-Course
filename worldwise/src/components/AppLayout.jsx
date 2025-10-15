import AppNav from "./AppNav"
import Sidebar from "./Sidebar"
import Map from "./Map"
import styles from '../styling/AppLayout.module.css'

export default function AppLayout(){
  return(
    <div className={styles.app}>
        <Sidebar />
        <Map />
    </div>
  )
}