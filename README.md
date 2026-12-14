# Movie WatchList

A simple React app to browse movies, filter them by genre and keep a watchlist.

## Features

- Movie cards showing poster, title, genre, year and rating
- Add movies to the watchlist and remove them
- No duplicates: the button shows "Added" and is disabled
- Genre filter (All, Action, Comedy, Drama and more)
- Loading spinner while movies are fetched
- "No movies found" message for empty results

## Built With

- React
- Axios
- Bootstrap

## Main Components

| Component | Purpose |
|---|---|
| `App` | Fetches movies and manages state and filtering |
| `MovieCard` | Displays one movie and its "Add to watchlist" button |
| `WatchLists` | Lists saved movies with a "Remove" button |

## React Concepts Used

- JSX and components
- Props and state (`useState`)
- Conditional rendering and events
- `useEffect` for data fetching
