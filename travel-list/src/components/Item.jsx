function Item({itemObj, items, setItems, }){

    const {item, count, packed} = itemObj
    
    function handleDelete(){
        const newItemsList = items.filter(ele => ele.item !== item)
        setItems(newItemsList)
    }

    const onTogglePacked = (itemName) => {
    setItems((prev)=>
      prev.map((item)=>
        item.item === itemName ? {...item,packed: !item.packed} : item
      )
    )
  }

    return(
        <li className="item">
            <input
              type="checkbox"
              checked={packed}
              onChange={()=>onTogglePacked(item)}
            />
            <span style={{ textDecoration: packed ? 'line-through' : 'none' }}>
              {count} {item}
            </span>
            <button 
              className="delete-btn"
              onClick={handleDelete}>
                x
            </button>
        </li>
    )
}

//checkbox --> ineractivity.

export default Item