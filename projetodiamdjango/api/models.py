from django.db import models
from django.contrib.auth.models import User
# Create your models here.

class Utilizador(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    saldo = models.FloatField(default=0)
    genero = models.CharField(max_length=1, default='M')
    data_nascimento = models.DateField(null=True, blank=True)
    telefone = models.CharField(max_length=9, null=True, blank=True)
    foto = models.ImageField(upload_to='fotos/utilizadores/', null=True, blank=True)
    endereco = models.CharField(max_length=200, null=True, blank=True)
    cidade = models.CharField(max_length=100, null=True, blank=True)
    pais = models.CharField(max_length=100, null=True, blank=True)
    codigo_postal = models.CharField(max_length=8, null=True, blank=True)

    def __str__(self):
        return self.user.username
    
class Produto(models.Model):
    nome = models.CharField(max_length=100)
    descricao = models.TextField()
    preco = models.FloatField()
    link = models.URLField(null=True, blank=True)
    stock = models.IntegerField()
    foto = models.ImageField(upload_to='fotos/produto/', null=True, blank=True)
    categoria = models.CharField(max_length=100)
    data_criacao = models.DateTimeField(auto_now_add=True)
    data_atualizacao = models.DateTimeField(auto_now=True)
    vendedor = models.ForeignKey(Utilizador, on_delete=models.CASCADE)

    def __str__(self):
        return self.nome
    
class Avaliacao(models.Model):
    produto = models.ForeignKey(Produto, on_delete=models.CASCADE)
    utilizador = models.ForeignKey(Utilizador, on_delete=models.CASCADE)
    comentario = models.TextField(null=True, blank=True)
    data = models.DateTimeField(auto_now_add=True)
    estrelas = models.IntegerField()

    def __str__(self):
        return self.produto.nome + ' - ' + self.utilizador.user.username