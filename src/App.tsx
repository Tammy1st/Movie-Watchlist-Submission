import React from 'react'
import Listmovies from './components/Listmovies'
import Addmovies from './components/Addmovies'

function App() {
  const [movies, setMyMovies] = React.useState([])
  return (
    <div className="flexflex col items-center bg-stone-100 p-4 h-screen">
      <h1 className="text-3xl font-bold underline mb-4">Movie Watchlist</h1>
      <Addmovies movies={movies} setMyMovies={setMyMovies}/>
      <Listmovies movies={movies} setMyMovies={setMyMovies}/>
    </div>
  )
}

export default App