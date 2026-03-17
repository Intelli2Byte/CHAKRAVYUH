import requests
import json

def check_url(url):
    print(f"Checking URL: {url}")
    try:
        resp = requests.post("http://127.0.0.1:5006/predict/url", json={"url": url})
        print(json.dumps(resp.json(), indent=2))
    except Exception as e:
        print(f"Error: {e}")

check_url("http://login-bank.com/update.exe")
check_url("http://google.com")
check_url("1.2.3.4")
check_url("bit.ly/hidden-link")
