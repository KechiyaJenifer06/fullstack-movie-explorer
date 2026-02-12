import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function MovieList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch('/api/movies')
      .then(res => res.json())
      .then(data => setMovies(data)) // <-- removed .data
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1rem',
      padding: '1rem'
    }}>
      {movies && movies.length > 0 ? (
        movies.map(movie => (
          <Link
            key={movie.id}
            to={`/movies/${movie.id}`}
            style={{ textDecoration: 'none', color: 'black', border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}
          >
            <h3>{movie.title}</h3>
            <p>{movie.tagline || 'No tagline'}</p>
            <p>Rating: {movie.vote_average}/10</p>
          </Link>
        ))
      ) : (
        <p>Loading movies...</p>
      )}
    </div>
  );
}
