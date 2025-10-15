import { useState } from "react";
import { Box, Main, Container } from "./componets/Layouts";
import NavBar from "./componets/NavBar";
import MovieDetails from "./componets/MovieDetails";
import { useMovies } from "./hooks/useMovies";
import { useLocalStorageState } from "./hooks/useLocalStorageState";


function average(arr){
  return arr.reduce((a,b)=>a+b,0)/arr.length
}

export default function App(){

  const [query, setQuery] = useState('')
  const [selectedID, setSelectedID] = useState(null)
  const [watched, setWatched] = useLocalStorageState([],"watched")

  //fetch movies
  const {movies, isLoading, error} = useMovies(query, handleCloseMovie)

  //functions
  function handleMovieClick(id){
    setSelectedID((selectedID)=> id === selectedID ? null : id)
  }

  function handleCloseMovie(){
    setSelectedID(null)
  }

  function watchedAfterUpdatedRating(id,rating){
    const movieToUpdate = watched.find(movie => movie.imdbID === id)
    if(!movieToUpdate){
      return
    } 
    const updatedMovie = {...movieToUpdate, userRating: rating}
    const newWatched = watched.map(movie => movie.imdbID === id ? updatedMovie : movie)
    setWatched(newWatched)
    handleCloseMovie()
  }

  function addToWatched(movie){
    setWatched(prev=>[...prev,movie])
  }

  function deleteWatched(id){
    setWatched((prev)=>
      prev.filter((movie)=>
        movie.imdbID !== id
      ))
  }

  return(
    <Container>
      <NavBar 
        query={query}
        setQuery={setQuery}
        length={movies ? movies.length: '0'}
      />
      <Main>
        <Box>
          {error && <ErrorMessage message={error} />}
          {!isLoading && !error && <SearchedMovies movies={movies} onSearchedMovieClick={handleMovieClick} />}
          {isLoading && <p>Loading...</p>}
        </Box>
        <Box>
          {selectedID ? 
           <MovieDetails 
             watched={watched}
              selectedID={selectedID} 
              onCloseMovie={handleCloseMovie}
              watchedAfterUpdatedRating={watchedAfterUpdatedRating}
              addToWatched={addToWatched}
           /> :
           <>
            <WatchedMovieData watchedData={watched} />
            <WatchedMovies
              watchedMovies={watched} 
              onDelete={deleteWatched} 
            />
           </>
          
          }
          
        </Box>
      </Main>
    </Container>
  )
}

function ErrorMessage({ message }) {
  return (
    <p className="error">
      <span>⛔️</span> {message}
    </p>
  );
}

function SearchedMovies({movies, onSearchedMovieClick}){
  return(
    <ul>
    {movies.map((movie,indx) => {
      return(
      <li 
        key={indx}
        type='button'
        className="movie"
        onClick={()=>onSearchedMovieClick(movie.imdbID)}
      >
        <img src={movie.Poster} alt={movie.Title}/>
        <div>
          <h3>{movie.Title}</h3>
          <p>🗓 {movie.Year}</p>
        </div>
      </li>
      )
    })}
    </ul>
  )
}




function WatchedMovieData({watchedData}){

  const imbdRating = watchedData.map((movie)=>movie.imdbRating)
  const ownRating = watchedData.map((movie)=>movie.userRating)
  const runtime = watchedData.map((movie)=>movie.Runtime)

  return(
    <div className="watched-movie-data">
      <h2>MOVIES YOU WATCHED</h2>
      <div>
        <p>#️⃣ {watchedData.length} movies</p>
        <p>⭐️ {watchedData.length > 0 ? average(imbdRating).toFixed(2) : 0}</p>
        <p>🌟 {watchedData.length > 0 ? average(ownRating).toFixed(2) : 0}</p>
        <p>⏳ {watchedData.length > 0 ? average(runtime) : 0} min</p>
      </div>
    </div>
  )
}

function WatchedMovies({watchedMovies, onDelete}){
  return(
    <ul>
      {watchedMovies.map((movie,indx)=>{
        return(
          <li className="watched-movie" key={indx}>
            <img src={movie.Poster} alt={movie.Title}/>
            <div>
              <h3>{movie.Title}</h3>
              <div className="own-movie-data">
                <p>⭐️ {movie.imdbRating}</p>
                <p>🌟 {movie.userRating}</p>
                <p>⏳ {movie.Runtime} min</p>
              </div>
            </div>
            <button onClick={()=>onDelete(movie.imdbID)}>-</button>
          </li>
        )})}
    </ul>
    
  )
}





