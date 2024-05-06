import requests
import json

res = requests.post('http://localhost:8000/api/user/login/', data={'username': 'filipecabrita', 'password': 'banana123'})

print(res.text)
res = requests.get('http://localhost:8000/api/user/')
print(res.text)

with open('token.html', 'w') as f:
    f.write(res.text)