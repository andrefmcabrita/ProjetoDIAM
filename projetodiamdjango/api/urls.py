from django.urls import path
from . import views

app_name = 'api'
urlpatterns = [
    path('', views.APIOverview, name="api"),
    # User Operations
    path('user/', views.getUser, name="user"),
    path('user/login/', views.loginView, name="login"),
    path('user/register/', views.registerView, name="register"),
    path('user/logout/', views.logoutView, name="logout"),
    path('userr/details/', views.getUserDetails, name="user_details"),
    # Product Operations
    # path('products/<int:product>', "", name="product"),
    # path('products/create', views.createProduct, name="new_product"),
    # path('products/update/<int:product>', "", name="update_product"),
    # path('products/delete/<int:product>', "", name="delete_product"),
]
