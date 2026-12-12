import pyodbc
import os
from dotenv import load_dotenv

load_dotenv()


def baglanti_olustur():
    baglanti = pyodbc.connect(
        f"DRIVER={{{os.getenv('DB_DRIVER')}}};"
        f"SERVER={os.getenv('DB_SERVER')};"
        f"DATABASE={os.getenv('DB_NAME')};"
        f"UID={os.getenv('DB_USER')};"
        f"PWD={os.getenv('DB_PASSWORD')};"
        "Encrypt=yes;"
        "TrustServerCertificate=yes;",
        timeout=10
    )

    return baglanti


if __name__ == "__main__":
    try:
        baglanti = baglanti_olustur()
        print("MSSQL bağlantısı başarılı!")
        baglanti.close()

    except pyodbc.Error as hata:
        print("Bağlantı hatası:", hata)