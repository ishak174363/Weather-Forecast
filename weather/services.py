"""
Weather service for interacting with OpenWeatherMap API
"""
import requests
from django.conf import settings
from datetime import datetime


class WeatherService:
    """Service class to handle weather API calls"""
    
    def __init__(self):
        self.api_key = settings.WEATHER_API_KEY
        self.base_url = settings.WEATHER_API_BASE_URL
        
    def get_current_weather(self, city):
        """
        Get current weather for a city
        
        Args:
            city (str): City name
            
        Returns:
            dict: Weather data or error
        """
        try:
            url = f"{self.base_url}/weather"
            params = {
                'q': city,
                'appid': self.api_key,
                'units': 'metric'
            }
            
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            
            data = response.json()
            
            return {
                'success': True,
                'data': {
                    'city': data['name'],
                    'country': data['sys']['country'],
                    'temperature': round(data['main']['temp']),
                    'feels_like': round(data['main']['feels_like']),
                    'temp_min': round(data['main']['temp_min']),
                    'temp_max': round(data['main']['temp_max']),
                    'humidity': data['main']['humidity'],
                    'pressure': data['main']['pressure'],
                    'description': data['weather'][0]['description'].title(),
                    'icon': data['weather'][0]['icon'],
                    'wind_speed': round(data['wind']['speed'] * 3.6, 1),  # Convert m/s to km/h
                    'wind_deg': data['wind'].get('wind_deg', 0),
                    'clouds': data['clouds']['all'],
                    'visibility': data.get('visibility', 0) / 1000,  # Convert to km
                    'sunrise': datetime.fromtimestamp(data['sys']['sunrise']).strftime('%H:%M'),
                    'sunset': datetime.fromtimestamp(data['sys']['sunset']).strftime('%H:%M'),
                    'timezone': data['timezone'],
                    'dt': data['dt']
                }
            }
        except requests.exceptions.RequestException as e:
            return {
                'success': False,
                'error': f'Failed to fetch weather data: {str(e)}'
            }
        except (KeyError, ValueError) as e:
            return {
                'success': False,
                'error': f'Error parsing weather data: {str(e)}'
            }
    
    def get_hourly_forecast(self, city):
        """
        Get 24-hour forecast for a city
        
        Args:
            city (str): City name
            
        Returns:
            dict: Hourly forecast data or error
        """
        try:
            # First get coordinates from city name
            geo_url = f"http://api.openweathermap.org/geo/1.0/direct"
            geo_params = {
                'q': city,
                'limit': 1,
                'appid': self.api_key
            }
            
            geo_response = requests.get(geo_url, params=geo_params, timeout=10)
            geo_response.raise_for_status()
            geo_data = geo_response.json()
            
            if not geo_data:
                return {
                    'success': False,
                    'error': 'City not found'
                }
            
            lat = geo_data[0]['lat']
            lon = geo_data[0]['lon']
            
            # Get forecast data
            url = f"{self.base_url}/forecast"
            params = {
                'lat': lat,
                'lon': lon,
                'appid': self.api_key,
                'units': 'metric',
                'cnt': 8  # 8 * 3 hours = 24 hours
            }
            
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            
            data = response.json()
            
            hourly_data = []
            for item in data['list']:
                hourly_data.append({
                    'time': datetime.fromtimestamp(item['dt']).strftime('%H:%M'),
                    'timestamp': item['dt'],
                    'temperature': round(item['main']['temp']),
                    'feels_like': round(item['main']['feels_like']),
                    'description': item['weather'][0]['description'].title(),
                    'icon': item['weather'][0]['icon'],
                    'humidity': item['main']['humidity'],
                    'wind_speed': round(item['wind']['speed'] * 3.6, 1),
                    'pop': round(item.get('pop', 0) * 100)  # Probability of precipitation
                })
            
            return {
                'success': True,
                'data': {
                    'city': data['city']['name'],
                    'country': data['city']['country'],
                    'hourly': hourly_data
                }
            }
        except requests.exceptions.RequestException as e:
            return {
                'success': False,
                'error': f'Failed to fetch forecast data: {str(e)}'
            }
        except (KeyError, ValueError, IndexError) as e:
            return {
                'success': False,
                'error': f'Error parsing forecast data: {str(e)}'
            }
    
    def get_weekly_forecast(self, city):
        """
        Get 7-day forecast for a city
        
        Args:
            city (str): City name
            
        Returns:
            dict: Weekly forecast data or error
        """
        try:
            # First get coordinates from city name
            geo_url = f"http://api.openweathermap.org/geo/1.0/direct"
            geo_params = {
                'q': city,
                'limit': 1,
                'appid': self.api_key
            }
            
            geo_response = requests.get(geo_url, params=geo_params, timeout=10)
            geo_response.raise_for_status()
            geo_data = geo_response.json()
            
            if not geo_data:
                return {
                    'success': False,
                    'error': 'City not found'
                }
            
            lat = geo_data[0]['lat']
            lon = geo_data[0]['lon']
            
            # Get forecast data (5 day / 3 hour forecast)
            url = f"{self.base_url}/forecast"
            params = {
                'lat': lat,
                'lon': lon,
                'appid': self.api_key,
                'units': 'metric'
            }
            
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            
            data = response.json()
            
            # Group by day and calculate daily min/max
            daily_data = {}
            for item in data['list']:
                date = datetime.fromtimestamp(item['dt']).strftime('%Y-%m-%d')
                day_name = datetime.fromtimestamp(item['dt']).strftime('%A')
                
                if date not in daily_data:
                    daily_data[date] = {
                        'date': date,
                        'day': day_name,
                        'temps': [],
                        'descriptions': [],
                        'icons': [],
                        'humidity': [],
                        'wind_speed': []
                    }
                
                daily_data[date]['temps'].append(item['main']['temp'])
                daily_data[date]['descriptions'].append(item['weather'][0]['description'])
                daily_data[date]['icons'].append(item['weather'][0]['icon'])
                daily_data[date]['humidity'].append(item['main']['humidity'])
                daily_data[date]['wind_speed'].append(item['wind']['speed'])
            
            # Format daily data
            weekly_forecast = []
            for date, day_data in list(daily_data.items())[:7]:  # Limit to 7 days
                # Get most common icon (daytime icon preferred)
                icons = day_data['icons']
                icon = max(set(icons), key=icons.count)
                
                # Get most common description
                descriptions = day_data['descriptions']
                description = max(set(descriptions), key=descriptions.count)
                
                weekly_forecast.append({
                    'date': date,
                    'day': day_data['day'],
                    'temp_min': round(min(day_data['temps'])),
                    'temp_max': round(max(day_data['temps'])),
                    'description': description.title(),
                    'icon': icon,
                    'humidity': round(sum(day_data['humidity']) / len(day_data['humidity'])),
                    'wind_speed': round(sum(day_data['wind_speed']) / len(day_data['wind_speed']) * 3.6, 1)
                })
            
            return {
                'success': True,
                'data': {
                    'city': data['city']['name'],
                    'country': data['city']['country'],
                    'daily': weekly_forecast
                }
            }
        except requests.exceptions.RequestException as e:
            return {
                'success': False,
                'error': f'Failed to fetch forecast data: {str(e)}'
            }
        except (KeyError, ValueError, IndexError) as e:
            return {
                'success': False,
                'error': f'Error parsing forecast data: {str(e)}'
            }
