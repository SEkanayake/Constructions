import urllib.request
import json
req = urllib.request.Request('https://unsplash.com/napi/search/photos?query=metal+water+pipe+dark&per_page=5', headers={'User-Agent': 'Mozilla/5.0'})
try:
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode())
        for result in data['results']:
            print("Desc: " + str(result['alt_description']) + " | URL: " + str(result['urls']['regular']))
except Exception as e:
    print(e)
