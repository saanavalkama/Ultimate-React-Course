import User from "./User"
import AddForm from "./AddFriendForm"
import Button from "./Button"
import Filters from "./Filters"
import { useState } from "react"
import friendListFunctions from "../functions/utilityFunctions"

export default function FriendList({onTriggerNotification,friends, setFriends, onToggleSelect, onToggleClose, activeFriendID}){

    const [formOpen, setFormOpen] = useState(false)
    //own file for onClicks
    const [filterMode, setFilterMode] = useState('default')

    const copyOfFriends = friendListFunctions(filterMode, friends)

    console.log(copyOfFriends)

    function onButtonClick(){
        setFormOpen(!formOpen)
    }

    return(
        <div>
            <Filters setFilterMode={setFilterMode} />
            <div className="friend-display">
            {copyOfFriends.map(friend =>
            <User
                key={friend.id}
                name={friend.name}
                balance={friend.balance}
                onToggleSelect={onToggleSelect}
                id={friend.id}
                onToggleClose={onToggleClose}
                activeFriendID={activeFriendID}
            />)}
            </div>
            {formOpen && <AddForm setFriends={setFriends} friends={friends} onTriggerNotification={onTriggerNotification} setFilterMode={setFilterMode}/>}
            <div style={{display:'flex', justifyContent:'center'}}>
                {formOpen ? <Button onClickHandler={onButtonClick}>Close</Button> : <Button onClickHandler={onButtonClick}>Open</Button>}
            </div>
        </div>
    )
}