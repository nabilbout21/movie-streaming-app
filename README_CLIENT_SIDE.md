# Movie Streaming & Download Landing Page

## Pure Client-Side HTML/CSS/JavaScript Application

This is a movie streaming and download landing page that uses the TMDB API. The application runs entirely in the browser with no backend required.

## Features

- 🎬 Search for movies using TMDB API
- 📺 View movie details with trailers
- 🎥 Watch movies online (with CPA locker integration)
- 🔗 Download links for different qualities
- 🌍 Multi-language support (EN, ES, IT, FR, DE)
- 📱 Responsive design
- 🎨 Modern UI with Bootstrap

## File Structure

```
js_app/
├── index.html          # Main HTML file
├── app.js              # Main application logic
├── router.js           # Client-side routing
├── api.js              # TMDB API functions
├── config.js           # Configuration settings
├── styles.css          # Custom styles
└── public/             # Static assets
    ├── css/            # CSS files
    │   ├── bootstrap.min.css
    │   ├── inctest.css
    │   └── main.css
    └── imgs/           # Images and logos
```

## How to Run

### Option 1: Using a Simple HTTP Server

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Node.js (with http-server):**
```bash
npx http-server -p 8000
```

**PHP:**
```bash
php -S localhost:8000
```

Then open your browser and navigate to: `http://localhost:8000`

### Option 2: Using Live Server (VS Code Extension)

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 3: Direct File Access (Limited)

You can open `index.html` directly in your browser, but some features may not work due to CORS restrictions. Using a local server is recommended.

## Configuration

Edit `config.js` to customize:

- **TMDB API Key**: Your TMDB API key
- **CPA Settings**: AdBluMedia integration settings
- **Video Source**: Default video URL
- **Features**: Enable/disable coming soon and related movies sections

```javascript
const CONFIG = {
    tmdb_api_key: 'your-api-key-here',
    video_mp4: 'your-video-url-here',
    pause_time: 5,
    comingsoon: true,
    related: true,
    // ... other settings
};
```

## Navigation

The application uses hash-based routing:

- `#/` - Home page with search
- `#/search?q=movie-name` - Search results
- `#/movie/123` - Movie details page
- `#/dow/123` - Watch/download page

## API Integration

The app makes direct API calls to:
- **TMDB API**: For movie data, search, and metadata
- **CPA Build**: For content locking (optional)

All API calls are made from the client-side, so ensure your TMDB API key is valid.

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ⚠️ Internet Explorer (not supported)

## Security Notes

- The TMDB API key is exposed in the client-side code. For production, consider using a backend proxy.
- Right-click is disabled by default (`oncontextmenu="return false;"`)
- Video controls are limited to prevent downloads

## License

This project is for educational purposes. Make sure you comply with TMDB's terms of service and any applicable content licensing.

## Credits

- **TMDB API**: The Movie Database for movie data
- **Bootstrap**: For responsive UI components
- **Font Awesome**: For icons
