import toggleFilter from "../functions/clickFunctions"
import Button from "./Button"

export default function Filters({setFilterMode}){

    //modes: sortByName, owesYou, youOwe, settled

    return(
        <div className="filter-bar"> 
            <button
                className="filter-button"
                value='default'  
                onClick={(e)=>toggleFilter(e, setFilterMode)}  
            >
                All
            </button>
            <button
                className="filter-button"
                value='sortByName'  
                onClick={(e)=>toggleFilter(e, setFilterMode)}  
            >
                A-Z
            </button>
            <button
                className="filter-button"
                value='owesYou'  
                onClick={(e)=>toggleFilter(e, setFilterMode)}
            >
                Owes you
            </button>
            <button
                className="filter-button"
                value='youOwe'  
                onClick={(e)=>toggleFilter(e, setFilterMode)}>
                    You Owe
            </button>
            <button
                className="filter-button"
                value='settled'  
                onClick={(e)=>toggleFilter(e, setFilterMode)}>
                    Settled
            </button>
        </div>)
}

