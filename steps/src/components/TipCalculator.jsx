import { useState } from "react"


export default function TipCalculator(){

    const [bill, setBill] = useState(0)
    const [tipOne, setTipOne] = useState(0)
    const [tipTwo, setTipTwo] = useState(0)

    function calculateTip(){
        if (tipOne && tipTwo){
            return Math.round(bill * ((tipOne+tipTwo)/100/2))
        } 
        else if(tipOne){
            return Math.round(bill * (tipOne/100))
        }
        else if(tipTwo){
            return Math.round(bill * (tipTwo/100))
        }
        else{
            return 0
        }
    }

    return(
      <div className="calc">
        <h1>Tip calcualator</h1>
        <div className="input-div">
            <span>How much was the bill</span>
            <input
                value={bill}
                onChange={(e)=> setBill(Number(e.target.value))}
            />
        </div>
        <div className="input-div">
            <span>How did you like the service</span>
            <select
                value={tipOne}
                onChange={(e)=>setTipOne(Number(e.target.value))}
            >
                <option value={0} key="0">Dissatisfied (0%)</option>
                <option value={5} key="1">It was okey (5%)</option>
                <option value={10} key="2">It was good (10%)</option>
                <option value={20} key="3">Absolutely amazing (20%)</option>
            </select>
        </div>
        <div className="input-div">
            <span>How did your friend like the service</span>
            <select
                value={tipTwo}
                onChange={(e)=>setTipTwo(Number(e.target.value))}
            >
                <option value={0} key="0">Dissatisfied (0%)</option>
                <option value={5} key="1">It was okey (5%)</option>
                <option value={10} key="2">It was good (10%)</option>
                <option value={20} key="3">Absolutely amazing (20%)</option>
            </select>
        </div>
        <div className="tip-display">
        {bill && (tipOne || tipTwo) ?
            <div className="pay-div">
                <p1>You pay: ${bill+calculateTip()} (${bill}+${calculateTip()})</p1>
                <p1>You pay tip: ${calculateTip()}</p1>
            </div>
             : 
            <span>Please set the bill and at least one tip</span>}
        </div>
        <button onClick={()=>{
            setBill(0)
            setTipOne(0)
            setTipTwo(0)
        }}>Reset</button>
      </div>)
}