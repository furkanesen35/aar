import requests
from bs4 import BeautifulSoup

url = "https://www.academicsatrisk.org/"
response = requests.get(url)
soup = BeautifulSoup(response.text, "html.parser")

# Extract all text content
page_text = soup.get_text(separator="\n", strip=True)
with open("scraped_text.txt", "w", encoding="utf-8") as f:
    f.write(page_text)

# Extract all links
with open("scraped_links.txt", "w", encoding="utf-8") as f:
    for link in soup.find_all("a", href=True):
        f.write(link["href"] + "\n")

print("Scraping complete. Text and links saved.")
