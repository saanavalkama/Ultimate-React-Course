import { useRef } from "react"
import { useKey } from "../hooks/useKey"

export default function NavBar({query, setQuery,length}){

  const inputEl = useRef(null)
  
  useKey('Enter',function(){
    if(document.activeElement === inputEl.current) return
    inputEl.current.focus()
    setQuery('')
  })

  return(
    <nav className="nav-bar">
      <h3 className="logo">🍿 usePopcorn</h3>
      <input 
        type='text'
        placeholder="Search movies..."
        value={query}
        onChange={(e)=>setQuery(e.target.value)}
        ref={inputEl}
      />
      <p className="num-results">Found {length} results</p>
    </nav>
  )
}