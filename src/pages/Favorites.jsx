import '../css/Favorites.css';
import { useMovieContext } from '../contexts/MovieContext';
import MovieCard from '../components/MovieCard';

function Favorites() {
    const {favorites} = useMovieContext();
    if (favorites){
        return(
            <div className="favorites-container">
                <h2>Favorites</h2>
                <div className="favorites-grid">
                    {favorites.map(movie => (
                        <MovieCard key={movie.id} movie={movie}/>
                    ))}
                </div>
            </div>
        )
    }
    return <div className="favorites-empty">
        <h2>Favorites</h2>
        <p>No favorite items yet.</p>
    </div>
}

export default Favorites;