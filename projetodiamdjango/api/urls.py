from django.urls import path
from . import views

app_name = 'api'
urlpatterns = [
    path('', views.APIOverview, name="api"),
    path('login/', views.loginView, name="login"),
    path('register/', views.registerView, name="register"),
]
