import {BrowserRouter, Routes, Route, NavLink, Navigate} from 'react-router-dom'

//components
import Pricing from './components/Pricing'
import Product from './components/Product'
import Homepage from './components/Homepage'
import PageNotFound from './components/PageNotFound'
import AppLayout from './components/AppLayout'
import Login from './components/Login'
import CityList from './components/CityList'
import { useEffect, useState } from 'react'
import CountriesList from './components/CountriesList'
import City from './components/City'
import Form from './components/Form'

export default function App(){

  const [cities, setCities] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(()=>{
    async function getCities(){
      setIsLoading(true)
      setError('')
      try{
        const res = await fetch('http://localhost:9000/cities')
        if(!res.ok) throw new Error("Fetch failed")
        const data = await res.json()
        setCities(data)
      }catch(err){
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    getCities()
  },[])


  return(
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="product" element={<Product />} />
          <Route path="pricing" element={<Pricing/>} />
          <Route index element={<Homepage />} />
          <Route path="*" element={<PageNotFound />} />
          <Route path="app" element={<AppLayout />}>
            <Route index element={<Navigate replace to="cities" />}  />
            <Route path="cities" element={<CityList cities={cities} isLoading={isLoading} error={error} />} />
            <Route path="cities/:id" element={<City />} />
            <Route path="countries" element={<CountriesList cities={cities} isLoading={isLoading}/>} />
            <Route path="form" element={<Form />} />
          </Route>
          <Route path="/login" element={<Login />} />
        </Routes>
    </BrowserRouter>
    </div>)
}