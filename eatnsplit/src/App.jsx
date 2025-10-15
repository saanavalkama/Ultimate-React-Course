import Header from './components/Header'
import AddFriendForm from './components/AddFriendForm'
import Button from './components/Button'
import { useState } from 'react'

export default function App(){

  const dummyData = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
]

  const [addFriendFormOpen, setAddFriendFormOpen] = useState(false)
  const [friends, setFriends] = useState(dummyData)
  const [activeFriend,setActiveFriend] = useState(null)

  function toggleAddFriend(){
    setAddFriendFormOpen((prev)=>!prev)
  }

  function toggleSelect(friend){
    setActiveFriend((curr)=>
      curr?.id === friend.id ? null : friend
    )
    setAddFriendFormOpen(false)
  }

  function handleAddFriend(friend){
    setFriends((prev)=>[...prev,friend])
    setAddFriendFormOpen(false)
  }

  function handleSplitBill(value){
    setFriends(friends => friends.map(
      friend => 
        friend.id === activeFriend.id ? 
          {...friend,balance: friend.balance+value}
          : friend
        
    ))
    setActiveFriend(null)
  }

  return(
      <div className='container'>
        <Header />
        <div className='app'>
          <div className='sidebar'>
            <FriendList 
              friends={friends} 
              onToggleSelect={toggleSelect} 
              activeFriend={activeFriend}
            />
            {addFriendFormOpen && <AddFriendForm  onAddFriend={handleAddFriend}/>}
            {addFriendFormOpen ? <Button onClick={toggleAddFriend}>Close</Button> : <Button onClick={toggleAddFriend}>Add friend</Button>}
          </div>
          {activeFriend && <AddBillForm key={activeFriend.id} activeFriend={activeFriend} onSplitBill={handleSplitBill}/>}
        </div>
      </div>
    )
}

function FriendList({friends, onToggleSelect, activeFriend}){
  return(
    <div className='friend-list'>
      {friends.map(friend => <User key={friend.id} user={friend} onToggleSelect={onToggleSelect} activeFriend={activeFriend} />)}
    </div>)
}

function User({user, onToggleSelect, activeFriend}){
  
  const isActive = activeFriend?.id === user.id
  
  return(
    <div className='user'>
      <img src={user.image} />
      <h3>{user.name}</h3>
      {user.balance === 0 && (
        <p>You and {user.name} are even</p>
      )}
      {user.balance > 0 && (
        <p style={{color:'green'}}>{user.name} owes you {user.balance}$</p>
      )}
      {user.balance < 0 && (
        <p style={{color:'red'}}>You owe {user.name} {user.balance}$</p>
      )}
      <Button onClick={()=>onToggleSelect(user)}>{isActive ? 'Close' : 'Select'}</Button>
    </div>)
}


function AddBillForm({activeFriend, onSplitBill}){

  const [bill, setBill] = useState('')
  const [paidByUser, setPaidByUser] = useState('')
  const paidByFriend = bill ? bill - paidByUser : '0'
  const [whoIsPaying, setWhoIsPaying] = useState('you')

  function handleWhoIsPaying(e){
    setWhoIsPaying(e.target.value)
  }

  function splitBill(e){
    e.preventDefault()
    
    if (!bill || ! paidByUser) return;

    onSplitBill(whoIsPaying === 'you' ? paidByFriend : -paidByUser )



  }

  return(
    <div className='split-bill'>
      <h2>Split bill with {activeFriend.name}</h2>
      <form className='add-bill-form' onSubmit={splitBill}>
        <label>Bill value</label>
        <input 
          type="text" 
          value={bill} 
          onChange={(e)=>setBill(e.target.value)} />
        <label>Your expense</label>
        <input 
          type="text" 
          value={paidByUser} 
          onChange={(e)=>setPaidByUser(e.target.value)} />
        <label>{activeFriend.name}'s expense</label>
        <input 
          type="text" 
          value={paidByFriend}
          disabled />
        <label>Who is paying the bill</label>
        <select
          value={whoIsPaying}
          onChange={handleWhoIsPaying}  
        >
          <option value='you'>You</option>
          <option value='friend'>{activeFriend.name}</option>
        </select>
        <Button>Split bill</Button>
      </form>
    </div>
  )
}

