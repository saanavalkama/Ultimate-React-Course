import { useState } from "react"

export default function TextExpander({
    collapsedNumWords = 10, 
    collapseButtonText = 'Show less',
    expandButtonText = 'show text', 
    buttonColor = '#fff', 
    buttonInLine = true, 
    className,
    isCollapsed = true,
    children
    }){

  const [collapsed, setCollapsed] = useState(isCollapsed)

  function getCollapsedWords(str,numWords) {
    return str.split(' ').slice(0, numWords).join(' ')
  }

  const textstring = collapsed ? getCollapsedWords(children,collapsedNumWords) : children

  return(<div className={className}>
    <span>{textstring}</span>
    <Button 
      onClick={()=>setCollapsed((prev)=>!prev)}
      buttonColor={buttonColor} 
      buttonInLine={buttonInLine}
    >
      {collapsed ? expandButtonText : collapseButtonText}
    </Button>  
                
  </div>)
  
}

function Button({buttonColor,buttonInLine,children,onClick}){

    const buttonStyle = {
        display: `${buttonInLine ? 'inline' : 'block'}`,
        backgroundColor: buttonColor
    }

    return <button
             style={buttonStyle}
             onClick={onClick}
            >
              {children}
            </button>
}

