import {useState, useEffect} from 'react'

export default function Currency(){

  const [amount, setAmount] = useState("")
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('USD')
  const [rate, setRate] = useState("")


  useEffect(()=>{
    async function fetchData(){
      try{
       const res = await fetch(`https://api.frankfurter.app/latest?amount=${amount}?from=${from}&to=${to}`)
       if(!res.ok){
        throw new Error('something went wrong while fetching')
       }
      const data = await res.json()
      console.log(data)
      setRate(data.rates[to])
      } catch(err){
        console.log(err)
      }
    }
    fetchData()
  },[amount,from,to])

  console.log(from)

  return(
    <div>
      <h2>currency converter</h2>
      <input
        value={amount}
        onChange={(e)=>setAmount(e.target.value)}
      />
      <select onChange={(e)=>setFrom(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <select onChange={(e)=>setTo(e.target.value)}>
        <option value="EUR">EUR</option>
        <option value="USD">USD</option>
        <option value="CAD">CAD</option>
        <option value="INR">INR</option>
      </select>
      <h3>Rate</h3>
      <p>{rate} {to}</p>
    </div>
    
  )
}