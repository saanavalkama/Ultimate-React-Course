import { useState } from "react"

function Form({items, setItems}){

    const [count, setCount] = useState(1)
    const [itemName, setItemName] = useState('')

    const nums = Array.from({ length: 20 }, (_, i) => i + 1)

    function submitForm(e){
        e.preventDefault()

        if (!itemName) return 
        
        const newObj = {item: itemName, count: count, packed: false}
        setItems([...items, newObj])
        setCount(1)
        setItemName('')
    }

    return(
        <div>
            <form onSubmit={submitForm} className="form">
                <h3>What do you need for your 😍 trip?</h3>
                <select 
                  value={count}
                  onChange={(e)=>setCount(Number(e.target.value))}
                >
                  {nums.map((num =>
                    <option
                      key={num}
                      value={num}
                    >
                      {num}
                    </option>
                  ))}
                </select>
                <input
                  type='text'
                  value={itemName}
                  onChange={(e)=> setItemName(e.target.value)}
                  placeholder="item..."
                />
                <button className='add-button' type="submit">Add</button>
            </form>
        </div>
    )
}

export default Form