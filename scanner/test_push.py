import requests

url = "http://localhost:3000/add-keyword"
data = {"keyword": "Acme"}

response = requests.post(url, json=data)
print(response.text)