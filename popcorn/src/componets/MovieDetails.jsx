import { useState, useEffect, useRef } from "react"
import StarRating from "./StarRating"
import { useKey } from "../hooks/useKey"

export default function MovieDetails({ watched, selectedID, onCloseMovie, watchedAfterUpdatedRating, addToWatched}){

  const [movie, setMovie] = useState({})
  const [rating, setRating] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const found = watched.some(movie => movie.imdbID === selectedID)
  const watchedUserRating = watched?.find(movie => movie.imdbID === selectedID)?.userRating
  const countRef = useRef(0)

  useKey('Escape', onCloseMovie)
  

  const API_key = 'b1693f6c'

  useEffect(()=>{
    if(rating){
      countRef.current = countRef.current + 1
    }
   
  },[rating])

  function handleAddMovie(){

      const newAddedMovie = {
        imdbID: selectedID,
        imdbRating: Number(movie.imdbRating),
        userRating:Number(rating),
        Poster: movie.Poster,
        Title: movie.Title,
        Year: movie.Year,
        Runtime: Number(movie.Runtime.split(" ")[0]),
        ratingDecision: countRef.current
      }
  
      if(!found){
        addToWatched(newAddedMovie)
        onCloseMovie()
      }
    }

  
  useEffect(()=>{
    async function fetchMovieDetails(){
      try{
        setIsLoading(true)
        const res = await fetch(`http://www.omdbapi.com/?apikey=${API_key}&i=${selectedID}`);
        if(!res.ok){
          throw new Error('Something went wrong while fetching movie details')
        }
        const data = await res.json()
        setMovie(data)
        setIsLoading(false)
      } catch(err){
        console.log(err)
      }
    }
    fetchMovieDetails()
  },[selectedID])

  useEffect(()=>{
    document.title = movie ? `Movie | ${movie.Title}` : 'usePopcorn'

    return function(){
        document.title = "usePopcorn"
    }
  },[movie])

  


  return(
    <div className="movie-details">
      <button className='left-arrow' onClick={onCloseMovie}>&larr;</button>
      {isLoading ? <p className="loader">loading...</p> : 
      <>
        <MovieDetail movie={movie}/>
        <RatingComponent
          setRating={setRating}
          rating={rating}
          handleAddMovie={handleAddMovie}
          watchedAfterUpdatedRating={watchedAfterUpdatedRating}
          selectedID={selectedID}
          found={found}
          watchedUserRating={watchedUserRating}
        />
        <MovieSummary movie={movie} />
      </>
      }
    </div>
  )
}

function RatingComponent({found, watchedUserRating, setRating, rating, handleAddMovie, watchedAfterUpdatedRating, selectedID}){
    return(
        <div className="rating-component">
          {found && <p>you have rated the movie {watchedUserRating} stars <span>⭐️</span> </p>}
          <StarRating
            className="rating"
            maxRating={10}
            size={25}
            onSetRating={setRating}
          />
          {rating > 0 && !found &&
          <button
            onClick={handleAddMovie}
          >+ Add to List</button>
          }
          {rating > 0 && found &&
          <button 
            onClick={()=>watchedAfterUpdatedRating(selectedID,rating)}
            >Update rating</button>
          }
        </div> 
    )
}

function MovieDetail({movie}){
    return(
        <div className='movie-detail'>
          <img src={movie.Poster} alt={movie.Title}/>
          <div>
            <h3>{movie.Title}</h3>
            <p>{movie.Released}·{movie.Runtime}</p>
            <p>{movie.Genre}</p>
            <p><span>⭐️</span>{movie.imdbRating} IMDb Rating</p>
          </div>
        </div>
    )
}

function MovieSummary({movie}){
  return(
    <section className="more-details">
      <p className="plot">{movie.Plot}</p>
      <p>Starring {movie.Actors}</p>
      <p>Directed by {movie.Director}</p>
    </section>
  )
}