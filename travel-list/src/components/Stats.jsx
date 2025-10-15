function Stats({items}){

    const itemsLenght = items.length
    const numPacked = items.filter(item => item.packed).length
    const percent = itemsLenght !== 0 ? Math.round((numPacked/itemsLenght)*100) : 0

    //conditional rendering of span : if all packed, then display different text, use tet op

    return(
        <div className='stats'>
          <span>You  have {itemsLenght} item{itemsLenght === 1 ? '' : 's'} on your list, and you have already packed {numPacked} ({percent}%)</span>
        </div>
    ) 
}

export default Stats