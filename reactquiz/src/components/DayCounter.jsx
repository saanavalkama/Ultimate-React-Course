import { useReducer } from "react";

export default function DayCounter() {
  
  const initialState = {count:0, step:1}
  const [state, dispatch] = useReducer(reducer, initialState)
  const {count, step} = state
  

  function reducer(state, action){
    switch(action.type){
        case 'dec':
            return {...state, count: state.count - state.step}
        case 'inc':
            return {...state, count: state.count + state.step}
        case 'setCount':
            return {...state, count: action.payload}
        case 'setStep':
            return {...state, step: action.payload}
        case 'reset':
            return initialState
        default:
            throw new Error("Unknown action")
    }
  }

  const today = new Date();
  today.setDate(today.getDate() + count);

  const options = { weekday: "short", year: "numeric", month: "short", day: "numeric" };
  const dateString = today.toLocaleDateString("en-US", options).replace(/,/g, "");

  const inc = function(){
    dispatch({type:'inc'})
  }

  const dec = function(){
    dispatch({type:'dec'})
  }

  const defineCount = function(e){
    dispatch({type:'setCount',payload: Number(e.target.value)})
  }

  const defineStep = function(e){
    dispatch({type: 'setStep', payload: Number(e.target.value)})
  }

  const reset = function(){
    dispatch({type:'reset'})
  }

  return (
    <div className="day-counter">
      <div className="range-div">
        <input
          type="range"
          min={0}
          max={10}
          value={step}
          onChange={defineStep}
        />
        <p>{step}</p>
      </div>

      <div>
        <button onClick={dec}>-</button>
        <input
          type="number"
          value={count}
          onChange={defineCount}
        />
        <button onClick={inc}>+</button>
      </div>

      <div>
        <p>{dateString}</p>
      </div>

      <button onClick={reset}>Reset</button>
    </div>
  );
}
