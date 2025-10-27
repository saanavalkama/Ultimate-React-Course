import {BrowserRouter, Routes, Route, NavLink, Navigate} from 'react-router-dom'
import { CitiesProvider } from './contexts/CitiesCotentext'
import {AuthProvider} from './contexts/AuthContext'


//components
import Pricing from './components/Pricing'
import Product from './components/Product'
import Homepage from './components/Homepage'
import PageNotFound from './components/PageNotFound'
import AppLayout from './components/AppLayout'
import Login from './components/Login'
import CityList from './components/CityList'
import CountriesList from './components/CountriesList'
import City from './components/City'
import Form from './components/Form'
import ProtectedRoute from './components/ProtectedRoute'

export default function App(){

 
  return(
    
    <AuthProvider>
    <CitiesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="product" element={<Product />} />
          <Route path="pricing" element={<Pricing/>} />
          <Route index element={<Homepage />} />
          <Route path="*" element={<PageNotFound />} />
          <Route path="app" element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>}>
            <Route index element={<Navigate replace to="cities" />}  />
            <Route path="cities" element={<CityList />} />
            <Route path="cities/:id" element={<City />} />
            <Route path="countries" element={<CountriesList />} />
            <Route path="form" element={<Form />} />
          </Route>
          <Route path="/login" element={<Login />} />
        </Routes>
    </BrowserRouter>
    </CitiesProvider>
    </AuthProvider>
  )
}