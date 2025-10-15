import { useState } from "react";

export default function App(){

  const content = [
  {
    summary: "React is a library for building UIs",
    details:
      "Dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    summary: "State management is like giving state a home",
    details:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    summary: "We can think of props as the component API",
    details:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
];

  return(<div className="container">
    <Tabbed content={content} />
  </div>)
}

function Tabbed({content}){

  const [activeTab, setActiveTab] = useState(0)

  function tabToggle(id){
    setActiveTab(id)
  }

  return(
  <div className="app">
    <div className="tabs">
      <Tab num={1} onTab={tabToggle} activeTab={activeTab} />
      <Tab num={2} onTab={tabToggle} activeTab={activeTab}/>
      <Tab num={3} onTab={tabToggle} activeTab={activeTab}/>
      <Tab num={4} onTab={tabToggle} activeTab={activeTab}/>
    </div>
    <div>
      {activeTab <= 2 ? 
        <TabContent key={activeTab} content={content[activeTab]} /> 
        : 
        <DifferentContent />
      }
    </div>
  </div>)
}

function Tab({num, onTab, activeTab}){
  return (
    <button 
      className={activeTab === num -1 ? 'active-tab' : 'tab'}
      onClick={()=>onTab(num-1)}
    >Tab {num}
    </button>
  )
}

function TabContent({content}){

  const [likes, setLikes] = useState(0)
  const [show, setShow] = useState(true)

  function handleUndo(){
    setLikes(0)
    setShow(true)
  }

  function handleUndoLater(){
    setTimeout(handleUndo,2000)
  }

  return(
    <div className="content">
      <h3>{content.summary}</h3>
      {show && <p>{content.details}</p>}
      <div className="tab-actions">
        <div>
          <button
            className="hide-button"
            onClick={()=>setShow((prev)=>!prev)}
          >
            {show ? 'hide details' : 'show details'}
          </button>
        </div>
        <div className="like-actions">
          <span>{likes} ❤️</span>
          <button
            onClick={()=>setLikes((prev)=>prev+1)}
          >+</button>
          <button
            onClick={()=>setLikes((prev)=>prev+3)}
          >+++</button>
        </div>
      </div>
      <Undos onUndo={handleUndo} onUndoLater={handleUndoLater} />
    </div>
  )
}

function DifferentContent() {
  return (
    <div className="different-content">
      <h4>I'm a DIFFERENT tab, so I reset state 💣💥</h4>
    </div>
  );
}

function Undos({ onUndo, onUndoLater }){
  return(
    <div className="tab-undo">
      <button onClick={onUndo}>Undo</button>
      <button onClick={onUndoLater}>Undo in 2s</button>
    </div>
  )
}
