# OTT Platform

A modern **Over-the-Top (OTT) streaming platform** built with React and Vite. Browse popular movies, search for your favorites, and manage a personalized collection of watched or bookmarked films.

**Deployement Link** - https://movie-web-app-zeta-one.vercel.app/

## Features

- 🎬 **Browse Popular Movies** - Discover trending movies on the home page
- 🔍 **Search Movies** - Search for any movie by title
- ❤️ **Favorites Management** - Add/remove movies from your favorites list
- 🎯 **Fast & Responsive** - Built with Vite for optimal performance
- 📱 **Clean UI** - User-friendly interface with smooth navigation

## Technologies Used

- **React 19.2** - UI library
- **Vite 8.0** - Build tool and dev server with HMR
- **React Router 7.16** - Client-side routing
- **The Movie Database (TMDb) API** - Movie data source
- **ESLint** - Code quality and linting
- **CSS** - Styling

## Project Structure

```
src/
├── components/       # Reusable React components
│   ├── MovieCard.jsx
│   └── NavBar.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   └── Favorites.jsx
├── contexts/        # React Context for state management
│   └── MovieContext.jsx
├── services/        # API calls and external services
│   └── api.js
├── css/             # Styling
│   ├── App.css
│   ├── Home.css
│   ├── Favorites.css
│   ├── MovieCard.css
│   ├── Navbar.css
│   └── index.css
├── App.jsx          # Main App component
└── main.jsx         # React DOM entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server with HMR
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## API Integration

This project uses [The Movie Database (TMDb) API](https://www.themoviedb.org/settings/api) to fetch movie data.

Current endpoints:
- `GET /movie/popular` - Fetch popular movies
- `GET /search/movie` - Search for movies by query

## Features in Detail

### Home Page
- Displays a list of popular movies on initial load
- Search functionality to find specific movies
- Loading and error states for better UX

### Favorites Page
- View all saved favorite movies
- Remove movies from favorites
- Persistent state management using Context API

### Navigation
- Simple navigation bar with links to Home and Favorites pages
- Active route highlighting

## Future Enhancements

- Movie details page with full information
- User authentication and persistent storage
- Movie ratings and reviews
- Watchlist functionality
- Dark/Light theme toggle
- Pagination for movie lists

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

This project is open source and available under the MIT License.
