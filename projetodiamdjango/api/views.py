from rest_framework.decorators import api_view
from django.views.decorators.csrf import csrf_exempt
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import render
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.http import HttpResponse
from .models import Utilizador, Produto, Avaliacao
from .serializers import ProdutoSerializer, UtilizadorSerializer
import logging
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
        login(request, user)
        logging.debug("User logged in")
        return Response("Login successful", status=status.HTTP_200_OK)
    else:
        logging.debug("User not logged in")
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
    logging.debug(request.user)
    if request.user.is_anonymous:
        return Response("User not logged in", status=status.HTTP_401_UNAUTHORIZED)
    else:
        user = request.user
        serializer = UtilizadorSerializer(user)
        return Response(serializer.data, status=status.HTTP_200_OK)