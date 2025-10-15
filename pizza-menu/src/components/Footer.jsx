const Footer = () => {

  function getTimeObj() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const timeObj = {
      formattedTime: `${hh}:${mm}`,
      isOpen: now.getHours() >= 10 && now.getHours() <= 22

    }
    return timeObj
  }

  const timeObj = getTimeObj()
  
  return(
    <footer className="footer">
      <p>We are open until 22:00. Come visit us or order online</p>
      <p>{timeObj.formattedTime}. {timeObj.isOpen ? 'We are currently open' : 'We are closed'}</p>
    </footer>
  ) 
}

export default Footer