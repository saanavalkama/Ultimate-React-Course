import { useEffect, useState } from "react";

const API_key = 'b1693f6c'

export function useMovies(query, callback){
    
    const [movies, setMovies] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")

     useEffect(()=>{

        callback?.()
        
        const controller = new AbortController()
    
        async function fetchMovies() {
            try {
              setIsLoading(true);
              setError("");
    
              const res = 
                await fetch(`http://www.omdbapi.com/?apikey=${API_key}&s=${query}`,{signal : controller.signal});
    
              if (!res.ok){
                throw new Error("Something went wrong with fetching movies");
              }
              const data = await res.json();
              if (data.Error === "Movie not found!"){
                throw new Error("Movie not found");
              } 
              if(data.Error === "Too many results."){
                throw new Error('Too many results')
              }
              setMovies(data.Search);
              setError("");
            } catch (err) {
              if(err.name !== "AbortError"){
                setError(err.message)
              }
            } finally {
              setIsLoading(false);
            }
          } 
          if(query.length < 3){
            setMovies([])
            setError('')
            return
          }
         //handleCloseMovie()
         fetchMovies()
    
         return function(){
          controller.abort()
         }
        // eslint-disable-next-line react-hooks/exhaustive-deps
        },[query])

        return {movies, isLoading, error }
    
}