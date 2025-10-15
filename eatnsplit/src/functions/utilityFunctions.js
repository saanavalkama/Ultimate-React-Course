export default function friendListFunctions(mode, list){
    
    const copyOfFriends = [...list]

    if(mode === 'default'){
      return copyOfFriends.sort((a,b)=>b.id - a.id)
    }

    if(mode === "sortByName"){
      console.log('here')
      return copyOfFriends.sort((a,b)=> a.name.localeCompare(b.name))
    }

    if(mode === 'owesYou'){
      return copyOfFriends.filter(friend => friend.balance < 0)
    }

    if(mode === 'youOwe'){
        return copyOfFriends.filter(friend => friend.balance > 0)
    }

    if(mode === 'settled'){
        return copyOfFriends.filter(friend => friend.balance === 0)
    }
  }