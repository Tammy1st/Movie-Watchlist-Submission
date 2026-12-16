import type { title } from 'node:process'
import React from 'react'


const Addmovies = ({movies, setMyMovies}) => {
    const [newmovies, setNewMovies] = React.useState("")

    const handlemovies = () => {
        if (!newmovies.trim()) return 
    
     setMyMovies([
        ...movies,
        {
            id: crypto.randomUUID(),
           title: newmovies,
            watched: false
        }
     ])

    }
    
    return(
    <div className="flex flex-col">
      <input
      value={newmovies}
      onChange={(e) => setNewMovies(e.target.value)}
      className="border-2 rounded p-1 border-gray-300"
      type="text"
      placeholder="Add a movie"
      />
      <button
      className="bg-teal-500 px-2 py-1 rounded cursor-pointer"
        onClick={handlemovies}
      >
        Add New Movie
      </button>
    </div>
    )
}
  


export default Addmovies