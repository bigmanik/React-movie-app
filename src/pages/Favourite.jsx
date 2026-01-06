import "../css/Favourite.css"
import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";


const favourite = () =>{
    const {favorites} = useMovieContext();
    if  (favorites)  {
        return  (
            <div  className="favorites"> 
                <h2> Your Favourite</h2>
        <div className="movies-grid">
                {favorites.map((movie) => 
                ( <MovieCard movie={movie} key={movie.id}/>
                ))}
            </div>
            </div>
             )
    }
    return <div className="favorites-empty">
         <h2>nothing yet</h2>
         <p>start adding movies to have favourites here </p>
    </div>
}

export default favourite;