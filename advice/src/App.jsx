import { useState, useEffect } from "react"

function App(){

  //state
  const [advice, setAdvice] = useState('')
  const [count,setCount] = useState(0)

  //fetch
  async function getAdvice(){
    const res = await fetch("https://api.adviceslip.com/advice")
    const data = await res.json()
    setAdvice(data.slip.advice)
    setCount(c=>c+1)
  }

  useEffect(()=>{
    getAdvice()
  },[])

  return(
    <>
      <Advice advice={advice} />
      <button onClick={getAdvice}>advice</button>
      <Message count={count} />
    </>
  )
}

function Advice({advice}){
  return <h2>{advice}</h2>
}

function Message(props){
  return <p>You have read <strong>{props.count}</strong> amount of advice</p>
}

export default App