import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`/api/movies/${id}`)
      .then(res => res.json())
      .then(data => setMovie(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!movie) return <p>Loading movie details...</p>;

  const releaseDate = new Date(movie.release_date).toLocaleDateString();

  return (
    <div style={{ padding: '1rem' }}>
      <h1>{movie.title}</h1>
      <p><strong>Tagline:</strong> {movie.tagline || 'No tagline'}</p>
      <p><strong>Overview:</strong> {movie.overview}</p>
      <p><strong>Release Date:</strong> {releaseDate}</p>
      <p><strong>Runtime:</strong> {movie.runtime} mins</p>
      <p><strong>Vote Average:</strong> {movie.vote_average}/10</p>
      <Link to="/">Back to Movies List</Link>
    </div>
  );
}
