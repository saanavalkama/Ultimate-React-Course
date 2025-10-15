export default function NavBar({ onViewClick }) {
  return (
    <div className="nav">
      <button onClick={() => onViewClick(0)}>Steps</button>
      <button onClick={() => onViewClick(1)}>Accordion</button>
      <button onClick={()=>onViewClick(2)}>Tip Calculator</button>
      <button onClick={()=>onViewClick(3)}>Text Expander</button>
      <button onClick={()=>onViewClick(4)}>Currency Converter</button>
      <button onClick={()=>onViewClick(5)}>Bank account</button>
    </div>
  )
}
