from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import render
from django.http import HttpResponse
from .models import Utilizador, Produto, Avaliacao
from .serializers import ProdutoSerializer, UtilizadorSerializer
# Create your views here.

def APIOverview(request):
    return HttpResponse("API BASE POINT") 

@api_view(['GET'])
def utilizadores(request):
    utilizadores = Utilizador.objects.all()
    serializer = UtilizadorSerializer(utilizadores, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def produtos(request):
    produtos = Produto.objects.all()
    serializer = ProdutoSerializer(produtos, many=True)
    return Response(serializer.data)