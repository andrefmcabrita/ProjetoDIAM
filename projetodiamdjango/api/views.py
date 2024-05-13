import logging
from rest_framework.decorators import api_view
from django.views.decorators.csrf import csrf_exempt
from django.core.files.storage import FileSystemStorage
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import render
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.http import HttpResponse
from .models import Utilizador, Produto, Avaliacao
from .serializers import ProdutoSerializer, UserSerializer, UtilizadorSerializer,AvaliacaoSerializer
import json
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
    
@api_view(['PUT'])
def updateUser(request):
    user = request.user
    utilizador = Utilizador.objects.get(user=request.user)
    logging.debug(request.POST)
    if request.POST.get('name') != None and request.POST.get('name') != "":
        user.username = request.POST.get('name')
    if request.POST.get('email') != None and request.POST.get('email') != "":
        user.email = request.POST.get('email')
    if request.POST.get('data_nascimento') != None and request.POST.get('data_nascimento') != "":
        utilizador.data_nascimento = request.POST.get('data_nascimento')
    if request.POST.get('password') != None and request.POST.get('password') != "":
        user.set_password(request.POST.get('password'))
    if request.POST.get('genero') != None and request.POST.get('genero') != "":
        utilizador.genero = request.POST.get('genero')
    if request.POST.get('telefone') != None and request.POST.get('telefone') != "":
        utilizador.telefone = request.POST.get('telefone')
    if request.POST.get('endereco') != None and request.POST.get('endereco') != "":
        utilizador.endereco = request.POST.get('endereco')
    if request.POST.get('foto') != None and request.POST.get('foto') != "":
        utilizador.foto = request.POST.get('foto')
    if request.POST.get('cidade') != None and request.POST.get('cidade') != "":
        utilizador.cidade = request.POST.get('cidade')
    if request.POST.get('pais') != None and request.POST.get('pais') != "":
        utilizador.pais = request.POST.get('pais')
    if request.POST.get('codigo_postal') != None and request.POST.get('codigo_postal') != "":
        utilizador.codigo_postal = request.POST.get('codigo_postal')
    
    user.save()
    utilizador.save()
    return Response("User updated", status=status.HTTP_200_OK)
    
@api_view(['GET'])
def getUserDetails(request):
    user = Utilizador.objects.get(user=request.user)
    serializer = UtilizadorSerializer(user)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['GET'])
def getUserProducts(request):
    user = Utilizador.objects.get(user=request.user)
    produtos = Produto.objects.filter(vendedor=user)
    serializer = ProdutoSerializer(produtos, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['GET'])
def getUserById(request, idSeller):
    user = User.objects.get(id=idSeller)
    serializer = UserSerializer(user)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['POST'])
@csrf_exempt
def getCart(request):
    carrinho = json.loads(request.POST.get("cart"))
    produtos = Produto.objects.all()
    for produto in produtos:
        if produto.id not in carrinho:
            produtos = produtos.exclude(id=produto.id)
    serializer = ProdutoSerializer(produtos, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['POST'])
@csrf_exempt
def createProduct(request):
    logging.debug(request.POST.get('image'))
    name = request.POST.get('name')
    description = request.POST.get('description')
    price = request.POST.get('price')
    category = request.POST.get('category')
    link = request.POST.get('link')
    stock = request.POST.get('stock')
    seller = request.POST.get('seller')
    # if request.FILES['image']:
    #     image = request.FILES['image']
    #     with open('/static/media/'+image.name, 'wb+') as destination:
    #         for chunk in image.chunks():
    #             destination.write(chunk)
    produto = Produto(nome=name, descricao=description, preco=price, categoria=category, stock=stock, link=link, vendedor_id=seller)#, foto="api/static/media/"+image.name)
    produto.save()
    return Response("Product created", status=status.HTTP_201_CREATED)

@api_view(['GET'])
def getProduct(request, product):
    try:
        # Get the product with the id passed in the url
        idDB = product
        logging.debug(idDB)
        produto = Produto.objects.get(id=idDB)            
        serializer = ProdutoSerializer(produto)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Produto.DoesNotExist:
         return Response("Produto não existe", status=status.HTTP_404_NOT_FOUND)
    
@api_view(['DELETE'])
def deleteProduct(request, product):
    try:
        # Get the product with the id passed in the url
        idDB = product
        logging.debug(idDB)
        produto = Produto.objects.get(id=idDB)
        produto.delete()
        return Response("Produto apagado", status=status.HTTP_200_OK)
    except Produto.DoesNotExist:
         return Response("Produto não existe", status=status.HTTP_404_NOT_FOUND)

@api_view(['PUT'])
def updateProduct(request, product):
    try:
        idDB = product
        logging.debug(request.POST)
        produto = Produto.objects.get(id=idDB)
        if request.POST.get('name') != None and request.POST.get('name') != "":
            produto.nome = request.POST.get('name')
        if request.POST.get('description') != None and request.POST.get('description') != "":
            produto.descricao = request.POST.get('description')
        if request.POST.get('price') != None and request.POST.get('price') != "":
            produto.preco = request.POST.get('price')
        if request.POST.get('category') != None and request.POST.get('category') != "":
            produto.categoria = request.POST.get('category')
        if request.POST.get('link') != None and request.POST.get('link') != "":
            produto.link = request.POST.get('link')
        if request.POST.get('stock') != None and request.POST.get('stock') != "":
            produto.stock = request.POST.get('stock')
        if request.POST.get('seller') != None and request.POST.get('seller') != "":
            produto.vendedor_id = request.POST.get('seller')
        if request.POST.get('image') != None and request.POST.get('image') != "":
            produto.foto = request.POST.get('image')
        produto.save()
        return Response("Produto atualizado", status=status.HTTP_200_OK)
    except Produto.DoesNotExist:
         return Response("Produto não existe", status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def getProducts(request):
    produtos = Produto.objects.all()
    produtos = produtos[:12]
    serializer = ProdutoSerializer(produtos, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['GET'])
def searchProducts(request , search):
    produtos = Produto.objects.filter(nome__contains=search)
    serializer = ProdutoSerializer(produtos, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['GET'])
def getAvaliacoes(request, avaliation):
    try:
        # Get the product with the id passed in the url
        idDB = avaliation
        logging.debug(idDB)
        avaliacoes = Avaliacao.objects.filter(produto_id=idDB)
        # Get the usernames of the users that made the reviews
        users = User.objects.filter(id__in=avaliacoes.values_list('utilizador_id', flat=True))
        serializerUsers = UserSerializer(users, many=True)
        serializer = AvaliacaoSerializer(avaliacoes, many=True)
        return Response({"avaliacoes":serializer.data, "users": serializerUsers.data}, status=status.HTTP_200_OK)
    except Produto.DoesNotExist:
         return Response("Produto não existe", status=status.HTTP_404_NOT_FOUND)
    
@api_view(['POST'])
@csrf_exempt
def createAvaliacao(request):
    logging.debug(request.POST)
    produto = request.POST.get('produtoId')
    user = request.POST.get('userId')
    rating = request.POST.get('rating')
    comment = request.POST.get('comment')
    avaliacao = Avaliacao(produto_id=produto, utilizador_id=user, estrelas=rating, comentario=comment)
    avaliacao.save()
    return Response("Avaliação criada", status=status.HTTP_201_CREATED)

@api_view(['DELETE'])
@csrf_exempt
def deleteAvaliacao(request, avaliation):
    try:
        logging.debug(avaliation)
        # Get the product with the id passed in the url
        avaliacao = Avaliacao.objects.get(id=avaliation)
        avaliacao.delete()
        return Response("Avaliação apagada", status=status.HTTP_200_OK)
    except Produto.DoesNotExist:
         return Response("Avaliação não existe", status=status.HTTP_404_NOT_FOUND)
    
@api_view(['PUT'])
def updateAvaliacao(request, avaliacao):
    try:
        # Get the product with the id passed in the url
        idDB = avaliacao
        logging.debug(idDB)
        avaliacao = Avaliacao.objects.get(id=idDB)
        logging.debug(request.PUT)
        avaliacao.rating = request.PUT.get('rating')
        avaliacao.comentario = request.PUT.get('comment')
        avaliacao.save()
        return Response("Avaliação atualizada", status=status.HTTP_200_OK)
    except Produto.DoesNotExist:
         return Response("Avaliação não existe", status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def getAvaliacao(request, avaliacao):
    try:
        # Get the product with the id passed in the url
        idDB = avaliacao
        logging.debug(idDB)
        avaliacao = Avaliacao.objects.get(id=idDB)
        serializer = ProdutoSerializer(avaliacao)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Produto.DoesNotExist:
         return Response("Avaliação não existe", status=status.HTTP_404_NOT_FOUND)
