import styles from '../styling/Sidebar.module.css'

export default function SidebarFooter(){
  return(
    <footer className={styles.footer}>
      <p className={styles.copyright}>&copy; Copyright {new Date().getFullYear()} by WorldWiseInc</p>
    </footer> )
}