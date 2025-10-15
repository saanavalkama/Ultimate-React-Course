import Header from "./components/Header"
import ItemList from "./components/ItemList"
import Form from "./components/Form"
import Stats from "./components/Stats"

import { useState } from "react"

function App(){

  const [items, setItems] = useState([])

  return(
    <div className='app'>
      <Header />
      <Form items={items} setItems={setItems}/>
      <ItemList items={items} setItems={setItems}/>
      <Stats items={items}/>
    </div>
  )
}

export default App
