function Message({step,message}){
    return(
        <>
            <p className="message">
                step {step}: {message}
            </p>
        </>
    )
}

export default Message