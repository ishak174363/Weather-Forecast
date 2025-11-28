"""
Class-based API views for weather endpoints
"""
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .services import WeatherService
from .serializers import (
    CurrentWeatherSerializer,
    HourlyForecastSerializer,
    WeeklyForecastSerializer
)


class CurrentWeatherView(APIView):
    """
    API view to get current weather for a city
    
    GET /api/weather/current/?city=London
    """
    
    def get(self, request):
        city = request.query_params.get('city')
        
        if not city:
            return Response(
                {'error': 'City parameter is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        weather_service = WeatherService()
        result = weather_service.get_current_weather(city)
        
        if not result['success']:
            return Response(
                {'error': result['error']},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        serializer = CurrentWeatherSerializer(data=result['data'])
        if serializer.is_valid():
            return Response(serializer.data, status=status.HTTP_200_OK)
        
        return Response(
            {'error': 'Invalid data format'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


class HourlyForecastView(APIView):
    """
    API view to get 24-hour forecast for a city
    
    GET /api/weather/hourly/?city=London
    """
    
    def get(self, request):
        city = request.query_params.get('city')
        
        if not city:
            return Response(
                {'error': 'City parameter is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        weather_service = WeatherService()
        result = weather_service.get_hourly_forecast(city)
        
        if not result['success']:
            return Response(
                {'error': result['error']},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        serializer = HourlyForecastSerializer(data=result['data'])
        if serializer.is_valid():
            return Response(serializer.data, status=status.HTTP_200_OK)
        
        return Response(
            {'error': 'Invalid data format'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


class WeeklyForecastView(APIView):
    """
    API view to get 7-day forecast for a city
    
    GET /api/weather/weekly/?city=London
    """
    
    def get(self, request):
        city = request.query_params.get('city')
        
        if not city:
            return Response(
                {'error': 'City parameter is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        weather_service = WeatherService()
        result = weather_service.get_weekly_forecast(city)
        
        if not result['success']:
            return Response(
                {'error': result['error']},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        serializer = WeeklyForecastSerializer(data=result['data'])
        if serializer.is_valid():
            return Response(serializer.data, status=status.HTTP_200_OK)
        
        return Response(
            {'error': 'Invalid data format'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
