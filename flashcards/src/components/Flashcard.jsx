export default function Flashcard({cardData, activeID, setActiveID}){

  return(
    <div className="card">
      <button 
        className="card-btn"
        onClick={()=>activeID === cardData.id ? setActiveID(null) : setActiveID(cardData.id)}
        style={{backgroundColor: `${activeID === cardData.id ? 'green' : 'red'}`}}
      >
        {activeID === cardData.id ? cardData.answer : cardData.question}
      </button>
    </div>
    )
}