export default function Panel({title, description, number, onTogglePanel, id, activeID}) {


  return (
    <div 
      className='panel'
      role='button'
      onClick={()=>onTogglePanel(id)}
      style={{borderTop: `${activeID === id ? '3px solid green' : ''}`}}
    >
      <span className={activeID === id ? "number-open" : "number-closed" }>{0+`${number}`}</span>
      <div>
        <span className={activeID === id ? "title-open" : "title-closed" }>{title}</span>
        {activeID === id && <span>{description}</span>}
      </div>
      {activeID === id ? <span>-</span> : <span>+</span>}
    </div>
  )
}
