from django.urls import path
from . import views

app_name = 'api'
urlpatterns = [
    path('', views.APIOverview, name="api"),
    path('user/login/', views.loginView, name="login"),
    path('user/register/', views.registerView, name="register"),
    path('user/logout/', views.logoutView, name="logout"),
    path('user/', views.getUser, name="user"),
    path('user/details/', views.getUserDetails, name="user_details"),
]
