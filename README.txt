GRAPESJS WEB TASARIM ÖDEVİ

Proje Açıklaması:
Bu projede GrapesJS kullanılarak web üzerinde HTML tasarımı yapılabilen bir editör hazırlanmıştır.
Kullanıcı sayfayı düzenleyebilir ve Kaydet butonuna basarak tasarımı kaydedebilir.

Kayıt Sistemi:
- Tasarım MySQL veritabanına kaydedilir.
- Tasarım ayrıca pages/saved-page.html dosyası olarak kaydedilir.

Docker ile Çalıştırma:

1- Projeyi GitHub üzerinden klonlayın.

git clone GITHUB_LINKI_BURAYA_YAZILACAK

2- Proje klasörüne girin.

cd grapesjs-odev

3- Docker ile projeyi başlatın.

docker compose up --build

4- Tarayıcıdan projeyi açın.

http://localhost:3000

5- Sayfayı düzenleyip Kaydet butonuna basın.

Docker sistemi Node.js uygulamasını ve MySQL veritabanını otomatik olarak başlatır.
Veritabanı ve tablo db.sql dosyası ile otomatik oluşturulur.

Docker Durdurma:

CTRL + C

Ardından:

docker compose down

Normal Çalıştırma:

1- npm install
2- MySQL Workbench üzerinden db.sql dosyasını çalıştırın.
3- server.js içindeki MySQL şifresini kendi bilgisayarınıza göre düzenleyin.
4- node server.js
5- Tarayıcıdan http://localhost:3000 adresine girin.