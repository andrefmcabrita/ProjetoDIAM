from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import render
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.http import HttpResponse
from .models import Utilizador, Produto, Avaliacao
from .serializers import ProdutoSerializer, UtilizadorSerializer
# Create your views here.

def APIOverview(request):
    return HttpResponse("API BASE POINT") 

@api_view(['POST'])
def loginView(request):
    username = request.POST.get('username')
    password = request.POST.get('password')
    
    user = authenticate(username=username, password=password)

    if user is not None:
        login(request, user)
        return Response("Login successful", status=status.HTTP_200_OK)
    else:
        return Response("Login failed", status=status.HTTP_401_UNAUTHORIZED)
    
def registerView(request):
    username = request.POST.get('username')
    password = request.POST.get('password')
    email = request.POST.get('email')
    first_name = request.POST.get('first_name')
    last_name = request.POST.get('last_name')
    user = User.objects.create_user(username=username, password=password, email=email, first_name=first_name, last_name=last_name)
    user.save()
    return Response("User created", status=status.HTTP_201_CREATED)