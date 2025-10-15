# Weather Forecast Application

A responsive weather forecast application built with HTML, CSS (Tailwind), and JavaScript that provides current weather conditions and 5-day forecasts for any location worldwide.

## Features

### Core Functionality
- **City Search**: Search weather by city name with input validation
- **Current Location**: Get weather for your current GPS location
- **5-Day Forecast**: Extended weather forecast with detailed information
- **Recent Cities**: Dropdown menu showing recently searched cities (stored locally)
- **Temperature Toggle**: Switch between Celsius and Fahrenheit for current temperature
- **Weather Alerts**: Custom alerts for extreme temperatures (>40°C or <-10°C)

### User Interface
- **Responsive Design**: Optimized for desktop, iPad Mini, and iPhone SE
- **Dynamic Backgrounds**: Background changes based on weather conditions
- **Weather Icons**: Visual weather condition indicators
- **Glass Morphism**: Modern UI with backdrop blur effects
- **Smooth Animations**: Loading spinners and transitions

### Technical Features
- **Input Validation**: Prevents invalid city names and empty searches
- **Error Handling**: Custom error modals instead of browser alerts
- **Local Storage**: Saves recent searches for quick access
- **Geolocation API**: Uses browser's location services
- **OpenWeatherMap API**: Reliable weather data source

## Setup Instructions

### Prerequisites
- Modern web browser with JavaScript enabled
- Internet connection for API calls
- OpenWeatherMap API key (free registration required)

### Installation Steps

1. **Clone or Download**
   \`\`\`bash
   git clone [repository-url]
   cd weather-forecast-app
   \`\`\`

2. **Get API Key**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate an API key

3. **Configure API Key**
   - Open `script.js`
   - Replace `your_openweathermap_api_key_here` with your actual API key:
   \`\`\`javascript
   const API_KEY = 'your_actual_api_key_here';
   \`\`\`

4. **Launch Application**
   - Open `index.html` in your web browser
   - Or serve using a local web server for better performance

## Usage Guide

### Searching for Weather
1. **By City Name**: Enter city name in the search box and click "Search" or press Enter
2. **Current Location**: Click "Current Location" button (requires location permission)
3. **Recent Cities**: Click on the search input to see recently searched cities

### Features Usage
- **Temperature Unit**: Click the °C/°F button next to temperature to toggle units
- **Weather Alerts**: Automatic alerts appear for extreme temperatures
- **5-Day Forecast**: Scroll down to see extended forecast with detailed metrics

### Responsive Breakpoints
- **Desktop**: Full layout with side-by-side current weather display
- **iPad Mini (768px)**: Stacked layout with adjusted spacing
- **iPhone SE (480px)**: Mobile-optimized with compressed elements

## File Structure

\`\`\`
weather-forecast-app/
├── index.html          # Main HTML structure
├── styles.css          # Custom CSS and weather backgrounds
├── script.js           # JavaScript functionality
└── README.md          # Documentation
\`\`\`

## API Integration

### OpenWeatherMap Endpoints Used
- **Current Weather**: `api.openweathermap.org/data/2.5/weather`
- **5-Day Forecast**: `api.openweathermap.org/data/2.5/forecast`

### Data Retrieved
- Temperature (current, feels like, min/max)
- Weather conditions and descriptions
- Humidity, wind speed, atmospheric pressure
- Weather icons and timestamps
- Geographic coordinates and location names

## Browser Compatibility

### Supported Browsers
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Required Features
- ES6+ JavaScript support
- CSS Grid and Flexbox
- Fetch API
- Geolocation API
- Local Storage

## Error Handling

### Common Issues and Solutions
1. **"City not found"**: Check spelling and try alternative city names
2. **"Location access denied"**: Enable location permissions in browser settings
3. **"Failed to fetch weather data"**: Check internet connection and API key
4. **API key error**: Ensure valid API key is configured in script.js

### Error Display
- Custom modal dialogs for user-friendly error messages
- No browser alert() popups used
- Clear instructions for resolving issues

## Performance Considerations

### Optimization Features
- Efficient API calls (single request per search)
- Local storage for recent cities (reduces API calls)
- Optimized images and icons from OpenWeatherMap CDN
- CSS transitions for smooth user experience
- Responsive images and layouts

### Loading States
- Loading spinner during API requests
- Smooth transitions between states
- Progressive content loading

## Development Notes

### Code Organization
- Modular JavaScript functions
- Semantic HTML structure
- Utility-first CSS with Tailwind
- Clear separation of concerns

### Customization Options
- Easy color scheme modification in CSS
- Configurable temperature alert thresholds
- Adjustable recent cities limit
- Customizable weather background animations

## License

This project is created for educational purposes. Weather data provided by OpenWeatherMap.

## Support

For issues or questions:
1. Check the error handling section above
2. Verify API key configuration
3. Ensure browser compatibility
4. Check browser console for detailed error messages
