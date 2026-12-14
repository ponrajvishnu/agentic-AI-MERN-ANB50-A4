import axios from 'axios';
import React, { useEffect, useState } from 'react'
import MovieCard from './components/MovieCard';
import WatchLists from './components/WatchLists';

function App() {

  const [movies, setMovies] = useState([]);
  const [watchList, setWatchList] = useState([]);
  const [genre, setGenre] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const genres = ["All", "Action", "Comedy", "Drama", "Adventure", "Fantasy", "Sci-Fi", "Horror", "Mystery"];

  useEffect(() => {
    axios.get("https://fooapi.com/api/movies")
    .then((response) => {
      console.log("Movie fetching API response = ", response.data)
      setMovies(response.data.data);
      setLoading(false);
    })
    .catch((err) => {
      console.log("Movie fetching error", err);
      setError(true);
      setLoading(false);
    })
  }, [])

  const isAdded = (id) => {
    return watchList.some((item) => item.id === id);
  }

  const addToWatchlist = (movie) => {
    if(!isAdded(movie.id)) {
      setWatchList([...watchList, movie]);
    }
  }

  const removeFromWatchList = (id) => {
    setWatchList(watchList.filter((movie) => movie.id !== id));
  }

  const filteredMovies = movies.filter((movie) => 
    genre === "All" || movie.genre.split(",").some((g) => g.trim() === genre)
  )

  return (
    <div className='container'>
      <h1 className='text-center'>Movie Watchlist</h1>
      <div className='d-flex flex-wrap justfity-content-center gap-2 my-4'>
        <span className='text-muted fw-semibold me-1 p-1'>Filter by genre:</span>
        {
          genres.map((name) => (
            <button key={name} className={`btn rounded-pill px-3 ${genre === name ? 'btn-warning' : 'btn-outline-primary'}`} onClick={() => setGenre(name)}>{name}</button>
          ))
        }
      </div>
      {
        loading ? (
          <p className='text-center text-info'>Movies Loading...</p>
        ) : error ? (
          <p className='text-center text-danger'>Something went wrong</p>
        ) : filteredMovies.length === 0 ? (
          <p className='text-center text-danger'> No movies </p>
        ) : 
        <div className='row'>
          <h5 className="col-12 mb-4">
            { genre === 'All' ? "All Movies" : `${genre} Movies` } ({filteredMovies.length})
          </h5>
          {
            filteredMovies.map((movie) => (
              <MovieCard 
                key = {movie.id}
                title = {movie.title}
                genre = {movie.genre}
                year = {movie.year}
                rating = {movie.imdbRating}
                poster = {movie.poster}
                added = {isAdded(movie.id)}
                onAdd = {() => addToWatchlist(movie)}
              />
            ))
          }
        </div>
      }
      <hr></hr>
      <WatchLists watchList = {watchList} onRemove = {removeFromWatchList} />  

      {watchList.length > 0 && (
        <a href="#watchlist" className="btn btn-dark rounded-pill shadow floating-btn">
          View Watchlist <span className="badge text-bg-warning ms-1">{watchList.length}</span> ↓
        </a>
      )} 
    </div>
  )
}

export default App
