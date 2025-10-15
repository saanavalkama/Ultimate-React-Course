import { useState } from "react"

export function Main({children}){
  return <div className="app">{children}</div>
}

export function Container({children}){
    return <div className="container">{children}</div>
}

export function Box({children}){

  const [isOpen, setIsOpen] = useState(true)

  function toggleOpen(){
    setIsOpen((prev)=>!prev)
  }

  return(
    <div className="box">
      <CollapseButton
        onCollapseClick={toggleOpen}
      >{isOpen ? '-' : '+'}</CollapseButton>
      {isOpen && children}
    </div>
  )
}

function CollapseButton({value,onCollapseClick,children}){
  return(
    <button 
      className="collapse-button"
      onClick={onCollapseClick}
      value={value}
    >
    {children}
    </button>)
}
