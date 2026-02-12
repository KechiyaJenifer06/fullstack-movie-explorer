const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3001;

const moviesFilePath = path.join(__dirname, 'movies_metadata.json');
let moviesData = [];

try {
  const rawData = fs.readFileSync(moviesFilePath, 'utf-8');
  moviesData = JSON.parse(rawData);
} catch (err) {
  console.error('Error reading movies file:', err);
}

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend server running!');
});

app.get('/api/movies', (req, res) => {
  res.json(moviesData);
});

app.get('/api/movies/:id', (req, res) => {
  const movie = moviesData.find(m => m.id == req.params.id);
  if (movie) {
    res.json(movie);
  } else {
    res.status(404).send({ message: 'Movie not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
