import { useReducer } from "react"

export default function BankAccount(){

    const initialState = {
        bankAccountOpen:false,
        balance:0,
        loan:0,
        hasLoan:false
    }
  
    function reducer(state,action){
        switch(action.type){
            case 'OPEN_ACCOUNT':
                return {...state, bankAccountOpen:true}
            case 'DEPOSIT':
                return {...state, balance : state.balance + action.payload}
            case 'WITHDRAWL':
                return {...state, balance: state.balance >= action.payload ? state.balance - action.payload : state.balance}
            case 'LOAN':
                return {...state, balance: state.balance + action.payload, loan: action.payload, hasLoan:true}
            case 'PAY_LOAN':
                return {...state, balance: state.balance >= action.payload ? state.balance - action.payload : state.balance, loan: 0, hasLoan:false}
            case 'CLOSE':
                return !hasLoan || state.balance === 0 ? initialState : state
            default:
                throw new Error('unknown action')
        }
    }

    const [state,dispatch] = useReducer(reducer,initialState)

    const {bankAccountOpen,balance,loan,hasLoan} = state

    return(
    <div className="account">
        <h1>useReducer Bank Account</h1>
        <p>Balance: {balance}</p>
        <p>Loan: {loan}</p>
        <button
            onClick={()=>dispatch({type:'OPEN_ACCOUNT'})}
            >Open account
        </button>
          <button
            onClick={()=>dispatch({type:'DEPOSIT',payload:150})} 
            disabled={!bankAccountOpen} 
          >
          Deposit 150
        </button>
        <button
          onClick={()=>balance >= 50 && dispatch({type:'WITHDRAWL',payload:50})}
          disabled={!bankAccountOpen}
        >
            withdrawl 50
        </button>
        <button
            onClick={()=>dispatch({type:'LOAN',payload:5000})}
            disabled={hasLoan || !bankAccountOpen}
        >
            request a loan of 5000
        </button>
        <button
            onClick={()=>dispatch({type:'PAY_LOAN',payload:5000})}
            disabled={!hasLoan || !bankAccountOpen}

        >
            Pay a loan

        </button>
        <button
            onClick={()=>dispatch({type:'CLOSE'})}
            disabled={balance !== 0 || !bankAccountOpen}
        >
            close account
        </button>
    </div>
  )
}