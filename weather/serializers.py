"""
Serializers for weather data
"""
from rest_framework import serializers


class CurrentWeatherSerializer(serializers.Serializer):
    """Serializer for current weather data"""
    city = serializers.CharField()
    country = serializers.CharField()
    temperature = serializers.IntegerField()
    feels_like = serializers.IntegerField()
    temp_min = serializers.IntegerField()
    temp_max = serializers.IntegerField()
    humidity = serializers.IntegerField()
    pressure = serializers.IntegerField()
    description = serializers.CharField()
    icon = serializers.CharField()
    wind_speed = serializers.FloatField()
    wind_deg = serializers.IntegerField()
    clouds = serializers.IntegerField()
    visibility = serializers.FloatField()
    sunrise = serializers.CharField()
    sunset = serializers.CharField()
    timezone = serializers.IntegerField()
    dt = serializers.IntegerField()


class HourlyForecastItemSerializer(serializers.Serializer):
    """Serializer for a single hourly forecast item"""
    time = serializers.CharField()
    timestamp = serializers.IntegerField()
    temperature = serializers.IntegerField()
    feels_like = serializers.IntegerField()
    description = serializers.CharField()
    icon = serializers.CharField()
    humidity = serializers.IntegerField()
    wind_speed = serializers.FloatField()
    pop = serializers.IntegerField()


class HourlyForecastSerializer(serializers.Serializer):
    """Serializer for hourly forecast data"""
    city = serializers.CharField()
    country = serializers.CharField()
    hourly = HourlyForecastItemSerializer(many=True)


class DailyForecastItemSerializer(serializers.Serializer):
    """Serializer for a single daily forecast item"""
    date = serializers.CharField()
    day = serializers.CharField()
    temp_min = serializers.IntegerField()
    temp_max = serializers.IntegerField()
    description = serializers.CharField()
    icon = serializers.CharField()
    humidity = serializers.IntegerField()
    wind_speed = serializers.FloatField()


class WeeklyForecastSerializer(serializers.Serializer):
    """Serializer for weekly forecast data"""
    city = serializers.CharField()
    country = serializers.CharField()
    daily = DailyForecastItemSerializer(many=True)
