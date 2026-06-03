from django.contrib import admin
from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
    TokenVerifyView,
)
from jwtapp.views import *
urlpatterns = [
    path('admin/', admin.site.urls),

    path('register/', register_view, name='register'),
    path('profile/', profile_view, name='profile'),
]
