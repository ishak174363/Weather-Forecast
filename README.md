# Weather Forecast Web Application

A professional weather forecasting application built with Django REST Framework and Tailwind CSS, featuring a unique glassmorphism design.

## Features

- **Current Weather**: Real-time weather data with temperature, humidity, wind speed, and conditions
- **24-Hour Forecast**: Hourly weather predictions with horizontal scrollable interface
- **7-Day Forecast**: Weekly weather outlook with daily min/max temperatures
- **Beautiful UI**: Glassmorphism design with purple-blue gradients and smooth animations
- **Responsive**: Mobile-first design that works on all screen sizes

## Tech Stack

- **Backend**: Django 5.0, Django REST Framework
- **Frontend**: HTML, Tailwind CSS, Vanilla JavaScript
- **API**: OpenWeatherMap API
- **Architecture**: Class-based APIViews for clean, maintainable code

## Setup Instructions

### Option 1: Docker (Recommended)

1. **Make sure Docker is installed**
   - Download from https://www.docker.com/products/docker-desktop

2. **Build and run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Open browser to `http://localhost:8000`

### Option 2: Local Python Setup

1. **Clone the repository**
   ```bash
   cd e:\Productions\Weather_Forecast
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Environment setup**
   - The `.env` file already contains the API key

5. **Run migrations**
   ```bash
   python manage.py migrate
   ```

6. **Start development server**
   ```bash
   python manage.py runserver
   ```

7. **Access the application**
   - Open browser to `http://localhost:8000`

## Docker Commands

- **Start containers**: `docker-compose up`
- **Start in background**: `docker-compose up -d`
- **Stop containers**: `docker-compose down`
- **View logs**: `docker-compose logs -f`
- **Rebuild**: `docker-compose up --build`

## API Endpoints

- `GET /api/weather/current/?city={city_name}` - Get current weather
- `GET /api/weather/hourly/?city={city_name}` - Get 24-hour forecast
- `GET /api/weather/weekly/?city={city_name}` - Get 7-day forecast

## Project Structure

```
Weather_Forecast/
├── weather_project/       # Django project settings
├── weather/              # Weather app with API views
├── templates/            # HTML templates
├── static/              # CSS and JavaScript files
├── requirements.txt     # Python dependencies
└── .env                 # Environment variables (not in git)
```

## License

MIT License
