import styles from '../styling/Message.module.css'

export default function Message({message}){

  return(
    <p className={styles.message}>
      <span>👋</span>{message}
    </p>
  )
}