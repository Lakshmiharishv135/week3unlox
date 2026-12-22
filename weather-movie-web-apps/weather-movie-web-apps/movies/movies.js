const movieForm = document.querySelector('#movie-form');
const queryInput = document.querySelector('#movie-query');
const movieStatus = document.querySelector('#movie-status');
const results = document.querySelector('#movie-results');

movieForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const query = queryInput.value.trim();
  if (!query) return;
  movieStatus.textContent = 'Searching movies…';
  results.replaceChildren();
  try {
    // iTunes Search API is public and does not require an API key.
    const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=movie&limit=24`);
    if (!response.ok) throw new Error('The movie service is temporarily unavailable.');
    const data = await response.json();
    if (!data.results.length) {
      movieStatus.textContent = 'No movies found. Try another title or keyword.';
      return;
    }
    movieStatus.textContent = `Found ${data.resultCount} result(s).`;
    data.results.forEach(movie => results.append(createMovieCard(movie)));
  } catch (error) {
    movieStatus.textContent = `${error.message} Please try again.`;
  }
});

function createMovieCard(movie) {
  const card = document.createElement('article');
  card.className = 'movie-card';
  const poster = movie.artworkUrl100
    ? movie.artworkUrl100.replace('100x100bb', '400x400bb')
    : '';
  const title = escapeHTML(movie.trackName || 'Untitled');
  const year = movie.releaseDate ? new Date(movie.releaseDate).getFullYear() : 'Year unavailable';
  const genre = movie.primaryGenreName || 'Genre unavailable';
  const description = movie.longDescription || movie.shortDescription || 'No description is available.';
  card.innerHTML = `
    ${poster ? `<img src="${poster}" alt="Poster for ${title}" loading="lazy">` : '<div class="empty-poster">No poster</div>'}
    <div class="movie-info">
      <h2>${title}</h2><p>${year} · ${escapeHTML(genre)}</p>
      <p>${movie.trackPrice != null ? `Price: ${movie.trackPrice} ${escapeHTML(movie.currency || '')}` : 'Price unavailable'}</p>
      <button type="button" aria-expanded="false">More details</button>
      <div class="movie-detail" hidden>${escapeHTML(description)}</div>
    </div>`;
  const button = card.querySelector('button');
  const detail = card.querySelector('.movie-detail');
  button.addEventListener('click', () => {
    detail.hidden = !detail.hidden;
    button.textContent = detail.hidden ? 'More details' : 'Show less';
    button.setAttribute('aria-expanded', String(!detail.hidden));
  });
  return card;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);
}
