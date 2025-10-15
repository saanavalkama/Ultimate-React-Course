import { useEffect, useState } from "react"
import Button from "./Button"

export default function SplitForm({onTriggerNotification, setActiveFriendID, activeFriendID, friends, setFriends}){

    const person = friends.filter(friend => friend.id === activeFriendID)[0]
    
    const [bill, setBill] = useState(0)
    const [ownExpense, setOwnExpense] = useState(0)
    const [personExpense, setPersonExpense] = useState(0)
    const [youPay, setYouPay] = useState(true)

    function handleSubmit(e){
        e.preventDefault()
        if(bill){
            const newBalance = youPay ? (bill-ownExpense)*-1 : ownExpense
            setFriends([...friends.map(f => f.id !== activeFriendID ? f : {...person, balance: person.balance + newBalance})])
            setBill(0)
            setOwnExpense(0)
            setPersonExpense(0)
            setYouPay(0)
            setActiveFriendID(null)
            onTriggerNotification({
                message: `You splitted the bill with ${person.name}`,
                status: 'success'
            }) 
        } else {
            onTriggerNotification({
                message: 'Set the bill and other fields',
                status:'error'
            })
        }
    }

    useEffect(()=>{
        setPersonExpense(bill-ownExpense)
    },[bill,ownExpense])

    return(
        <div className="add-form">
        <div>
        <h3 style={{textAlign:'center', marginBottom:'5px'}}>SPLIT A BILL WITH {person.name.toUpperCase()}</h3>
        <form onSubmit={handleSubmit}>
            <div className="form-row">
                <label>Bill value</label>
                <input
                    style={{width: '100px'}}
                    value={bill}
                    onChange={(e)=>setBill(Number(e.target.value))}
                />
            </div>
            <div className="form-row">
                <label>Your expense</label>
                <input
                    style={{width: '100px'}}
                    value={ownExpense}
                    onChange={(e)=>setOwnExpense(Number(e.target.value))}
                />
            </div>
            <div className="form-row">
                <label>{person.name}'s value</label>
                <input 
                    style={{width: '100px'}}
                    placeholder={personExpense}
                    disabled
                />
            </div>
            <div className="form-row">
                <label>Who is paying the bill</label>
                <select style={{width: '100px'}} onChange={(e)=>setYouPay(JSON.parse(e.target.value))}>
                    <option value={true} key="me">You</option>
                    <option value={false} key="you">{person.name}</option>
                </select>
            </div>
            <div style={{display:'flex', justifyContent:'center'}}>
                <Button>Split bill</Button>
            </div>
        </form>
        </div>
    </div>)
}