import Item from "./Item"
import { useState } from "react"

function ItemList({items, setItems}){

  const [sortBy, setSortBy] = useState('default')

  let listToView = []

  if (sortBy === 'default'){
    listToView = [...items]
  } else if (sortBy === 'desc'){
    listToView = items.slice().sort((a,b)=>a.item.toLowerCase().localeCompare(b.item.toLowerCase()))
  } else {
    const packedList = items.filter(ele => ele.packed)
    const notPackedList = items.filter(ele => !ele.packed)
    listToView = [...notPackedList, ...packedList]
  }



  /*function onSortChange(type){
        if(type === 'desc' ){
          const newSorted = items.slice().sort((a,b)=>a.item.toLowerCase().localeCompare(b.item.toLowerCase()))
          setItems(newSorted)
        } else if(type === 'packedStatus'){
          const packedList = items.filter(ele => ele.packed)
          const notPackedList = items.filter(ele => !ele.packed)
          setItems([...notPackedList, ...packedList])
        }
    }
  */

    function handleDelteteClick(){
        setItems([])
    }

    return(
        <div className="list">
        <ul className="item-list">
          {listToView.map(item =>
            <Item
              items={items}
              setItems={setItems} 
              itemObj={item}
            />
          )}
        </ul>
        <div className="actions">
          <select 
            className="input"
            value={sortBy}
            onChange={(e)=>setSortBy(e.target.value)}
          >
            <option value='default' key='1'>SORT BY INPUT ORDER</option>
            <option value='desc' key='2'>SORT BY DESCRIPTION</option>
            <option value='packedStatus' key='3'>SORT BY PACKED STATUS</option>
          </select>
          <button
            onClick={handleDelteteClick}
          >
            clear list
        </button>
        </div>
        </div>
    )
}

export default ItemList