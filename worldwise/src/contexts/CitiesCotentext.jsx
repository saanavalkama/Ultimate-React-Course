import { createContext, useContext, useEffect, useReducer } from "react";

const CitiesContext = createContext()

function CitiesProvider({children}){

    const intialValues = {
      cities: [],
      isLoading: false,
      error: '',
      currentCity: {}
    }

    function reducer(state,action){
      switch(action.type){
        case 'loading':
          return {...state, isLoading:true, error:''}

        case 'cities/loaded':
          return {
            ...state, 
            isLoading:false, 
            cities: action.payload}

        case 'city/loaded':
          return {
            ...state, 
            isLoading:false, 
            currentCity: action.payload}

        case 'city/created':
          return {
            ...state,
            isLoading: false,
            cities: [...state.cities, action.payload],
            currentCity: action.payload
          }

        case 'city/deleted':
          return{
            ...state,
            isLoading: false,
            cities: state.cities.filter(city => city.id !== action.payload),
            currentCity:  {}

          }

        case 'rejected':
          return {
            ...state, 
            isLoading: false, 
            error: action.payload
        }

        default: throw new Error("Action type not specified")
      }
    }

    const [state, dispatch] = useReducer(reducer,intialValues)


    const {cities, isLoading, error, currentCity} = state

    
    
    
      useEffect(()=>{
        async function getCities(){
          dispatch({type:'loading'})
          try{
            const res = await fetch('http://localhost:9000/cities')
            if(!res.ok) throw new Error("Fetch failed")
            const data = await res.json()
            dispatch({type:'cities/loaded',payload: data})
          }catch(err){
            dispatch({type:'rejected',payload:`Error in loading cities:${err.message}`})
          }
        }
    
        getCities()
      },[])

      async function getCity(id){
        dispatch({type:'loading'})
        try{
            const res = await fetch(`http://localhost:9000/cities/${id}`)
            if (!res.ok) throw new Error('fetch failed')
            const data = await res.json()
            dispatch({type:'city/loaded',payload:data})

        } catch (err){
          dispatch({type:'rejected',payload:`Error in loading the city:${err.message}`})
        } 
      }

      async function createCity(newCity){
        dispatch({type:'loading'})
        try{
            const res = await fetch(`http://localhost:9000/cities`,{
              method:'POST',
              body: JSON.stringify(newCity),
              headers:{
                "Content-Type": "application/json"
              }
            })  
            const data = await res.json()
            dispatch({type: 'city/created',payload: data})

        } catch (err){
            dispatch({type:'rejected',payload:`Error in loading the city:${err.message}`})
        } 
      }

      async function deleteCity(id){
        try{
          dispatch({type:'loading'})
          const res = await fetch(`http://localhost:9000/cities/${id}`,{
            method: 'DELETE'
          })
          if(!res.ok) throw new Error("Issues on deleting city")
          dispatch({type:'city/deleted', payload: id})
        }catch(err){
          dispatch({type:'rejected',payload:`Error in deleting the city:${err.message}`})
        }
      }

    return( 
      <CitiesContext.Provider
       value = {{cities, isLoading, error, getCity, currentCity, createCity, deleteCity}}
      >
        {children}
      </CitiesContext.Provider>
    )
}

function useCities(){
    const context = useContext(CitiesContext)
    if(context === undefined){
      throw new Error("Cities context was used outside its scope")
    }
    return context
}

// eslint-disable-next-line react-refresh/only-export-components
export {CitiesProvider, useCities}