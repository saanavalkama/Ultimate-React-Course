export default function Notification({notification}){

    return(
        <div className={notification.status === 'success' ? 'success-message' : 'error-message'}>
            <p1>{notification.message}</p1>
        </div>
    )
}