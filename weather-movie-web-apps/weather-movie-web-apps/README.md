# Weather App and Movie Search App

Two responsive web applications built using HTML5, CSS3 and JavaScript (ES6+).

## Features

### Weather App
- Search weather by city name.
- Use browser location (permission required).
- Current temperature, feels-like temperature, humidity and wind speed.
- Five-day forecast.
- Loading and error messages.
- Uses the free [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) and [Forecast API](https://open-meteo.com/en/docs).

### Movie Search App
- Search movies by title or keyword.
- Display poster, release year, genre and available price.
- Expand cards to read descriptions.
- Loading, empty-result and error states.
- Uses the public iTunes Search API; no API key required.

## Run locally
1. Download and extract this project.
2. Open the project folder in VS Code.
3. Start `index.html` using the VS Code Live Server extension, or run a local server.
4. Open the Weather App or Movie Search App from the home page.

> Tip: Browser geolocation generally requires HTTPS or localhost. API requests need an internet connection.

## Project structure
```text
weather-movie-web-apps/
├── index.html
├── style.css
├── weather/
│   ├── index.html
│   ├── weather.css
│   └── weather.js
├── movies/
│   ├── index.html
│   ├── movies.css
│   └── movies.js
└── README.md
```

## Git and GitHub
Run these commands in PowerShell from this project folder:

```powershell
git init
git add .
git commit -m "Initial commit: Weather and Movie Search apps"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/weather-movie-web-apps.git
git push -u origin main
```

Create an empty GitHub repository with the name `weather-movie-web-apps` first, then replace `YOUR-USERNAME` with your GitHub username. Do not initialize the GitHub repository with a README if you already have this local README.

## Concepts demonstrated
- Variables, functions, arrays and objects
- DOM selection and dynamic element creation
- Event listeners and form handling
- `async` / `await`, `fetch()` and Promises
- REST API requests and JSON parsing
- Error handling with `try` / `catch`
- Responsive CSS Grid and Flexbox
- Git commits and GitHub remote repository workflow
