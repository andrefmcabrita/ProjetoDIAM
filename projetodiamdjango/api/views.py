from django.shortcuts import render
from django.http import HttpResponse
# Create your views here.

def APIOverview(request):
    return HttpResponse("API BASE POINT") 
