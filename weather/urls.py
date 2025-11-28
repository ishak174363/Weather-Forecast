"""
URL configuration for weather app
"""
from django.urls import path
from .views import CurrentWeatherView, HourlyForecastView, WeeklyForecastView

app_name = 'weather'

urlpatterns = [
    path('current/', CurrentWeatherView.as_view(), name='current-weather'),
    path('hourly/', HourlyForecastView.as_view(), name='hourly-forecast'),
    path('weekly/', WeeklyForecastView.as_view(), name='weekly-forecast'),
]
