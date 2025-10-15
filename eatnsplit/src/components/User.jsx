import Button from "./Button"

export default function User({id, name, balance, onToggleSelect, onToggleClose, activeFriendID}){

    //TODO: conditional for buttons, behaviour funky
    function generateBalanceString(){
        if (balance === 0) return <p1 style={{fontSize: '0.85em'}}>You and {name} are even</p1>
        else if (balance < 0) return <p1 style={{color:'green', fontSize:'0.85'}}>{name} owes you ${Math.abs(balance)}€</p1>
        else return <p1 style={{color: 'red', fontSize:'0.85'}}>You owe {name} {balance}€</p1>
    }

    return(
        <div className="user">
            <div>
                <img
                 src={`https://i.pravatar.cc/50?u=${name.toLowerCase()}`}
                 style={{borderRadius: '50%'}}
                 />
            </div>
            <div style={{width: '180px'}}>
                <p style={{fontWeight:'600'}}>{name}</p>
                {generateBalanceString()}
            </div>
            <div>
                {activeFriendID === id ? < Button onClickHandler={onToggleClose}>close</Button> : 
                < Button onClickHandler={()=>onToggleSelect(id)}>select</Button>}
            </div>
        </div>)
}

/* generateBalanceString -->
    use {balance === 0 && (
        <jsx code/>
    )}
    ...
*/