import logging
from rest_framework.decorators import api_view
from django.views.decorators.csrf import csrf_exempt
import hashlib
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import render
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.http import HttpResponse
from .models import Utilizador, Produto, Avaliacao
from .serializers import ProdutoSerializer, UserSerializer, UtilizadorSerializer
# Create your views here.

def APIOverview(request):
    return HttpResponse("API BASE POINT") 

@api_view(['POST'])
def loginView(request):
    logging.debug(request.POST)
    username = request.POST.get('username')
    password = request.POST.get('password')
    
    user = authenticate(username=username, password=password)
    
    if user is not None:
        # Login and save the user in the session
        login(request, user)
        logging.debug("logou")
        return Response({"username": user.get_username()}, status=status.HTTP_200_OK)
    else:
        return Response("Login failed", status=status.HTTP_403_FORBIDDEN)
    
@api_view(['POST'])
def registerView(request):
    print(request.POST)
    username = request.POST.get('username')
    password = request.POST.get('password')
    email = request.POST.get('email')
    birthdate = request.POST.get('birthdate')
    user = User.objects.create_user(username=username, password=password, email=email)
    utilizador = Utilizador(user=user, data_nascimento=birthdate)
    utilizador.save()
    return Response("User created", status=status.HTTP_201_CREATED)

@api_view(['GET'])
def logoutView(request):
    logout(request)
    return Response("Logout successful", status=status.HTTP_200_OK)

@api_view(['GET'])
def getUser(request):
    if request.user.is_anonymous:
        return Response({"isLogged": False,"data":"User not logged in"}, status=status.HTTP_401_UNAUTHORIZED)
    else:
        user = request.user
        serializer = UserSerializer(user)
        logging.debug(request.user)
        return Response({"isLogged": True,"data":serializer.data}, status=status.HTTP_200_OK)
    
@api_view(['GET'])
def getUserDetails(request):
    user = Utilizador.objects.get(user=request.user)
    serializer = UtilizadorSerializer(user)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['POST'])
@csrf_exempt
def createProduct(request):
    logging.debug(request.POST)
    # Generate a id for the product using the name, description and seller
    ok = request.POST.get('name') + request.POST.get('description') + request.POST.get('seller')
    id = hashlib.md5(ok.encode()).hexdigest()
    id = ''.join([i for i in id if not i.isalpha()])
    name = request.POST.get('name')
    description = request.POST.get('description')
    price = request.POST.get('price')
    category = request.POST.get('category')
    link = request.POST.get('link')
    stock = request.POST.get('stock')
    seller = Utilizador.objects.get(user=request.user)
    image = request.POST.get('image')
    produto = Produto(id=id, nome=name, descricao=description, preco=price, categoria=category, stock=stock, link=link, vendedor=seller, foto=image)
    produto.save()
    return Response("Product created", status=status.HTTP_201_CREATED)

@api_view(['GET'])
def getProduct(request):
    #Ir abse de dados buscar produto com o ID
        try:
            # Get the product with the id passed in the url
            id = request.GET.get('id')
            produto = Produto.objects.get(id=id)            
            serializer = ProdutoSerializer(produto, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Produto.DoesNotExist:
            return Response("Produto não existe", status=status.HTTP_404_NOT_FOUND)
