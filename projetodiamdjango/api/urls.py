from django.urls import path
from . import views

app_name = 'api'
urlpatterns = [
    path('', views.APIOverview, name="api"),
    path('users/', views.utilizadores, name="users"),
    path('products/', views.produtos, name="products"),
]
