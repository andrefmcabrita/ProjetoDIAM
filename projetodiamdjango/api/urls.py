from django.urls import path
from . import views

app_name = 'api'
urlpatterns = [
    path('', views.APIOverview, name="api"),
    # User Operations
    path('user/', views.getUser, name="user"),
    path('user/<int:idSeller>/', views.getUserById, name="sellerById"),
    path('user/login/', views.loginView, name="login"),
    path('user/register/', views.registerView, name="register"),
    path('user/logout/', views.logoutView, name="logout"),
    path('user/details/', views.getUserDetails, name="user_details"),
    path('user/update/', views.updateUser, name="update_user"),
    path('user/products/', views.getUserProducts, name="update_user"),
    # Product Operations
    path('products/<int:product>/', views.getProduct, name="product"),
    path('products/create/', views.createProduct, name="new_product"),
    path('products/update/<int:product>/', views.updateProduct, name="update_product"),
    path('products/delete/<int:product>/', views.deleteProduct, name="delete_product"),
    path('products/', views.getProducts, name="products"),
    path('products/search/<str:search>/', views.searchProducts, name="search_products"),
    path('products/cart/', views.getCart, name="cart"),
    # Avaliation Operations
    path('avaliacao/create/', views.createAvaliacao, name="new_avaliation"),
    #path('avaliation/update/<int:avaliation>/', views.updateAvaliation, name="update_avaliation"),
    path('avaliation/delete/<int:avaliation>/', views.deleteAvaliacao, name="delete_avaliation"),
    path('avaliation/<int:avaliation>/', views.getAvaliacoes, name="avaliations"),
]
