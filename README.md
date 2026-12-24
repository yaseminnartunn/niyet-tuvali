# Niyet Tuvali

Türkçe isteklerden kişisel çalışma alanı oluşturan web uygulaması. İlk girişte tuval boştur. Kullanıcı kutu önerisini önizler, saklar ve düzenler.

## Bağlantılar

- Canlı yayın: https://niyet-tuvali-gamma.vercel.app
- GitHub deposu: https://github.com/yaseminnartunn/niyet-tuvali
- YouTube demo: https://youtu.be/P1aaZeBTDnw

## Özellikler

- Kullanıcı adıyla yerel oturum ve kullanıcıya göre ayrı kayıt
- Not, görev listesi, geri sayım, saat, bağlantı ve hava durumu kutuları
- Önizleme, Evet/Hayır onayı, sürükleme, boyutlandırma, istekle düzenleme ve silme
- Tarayıcıda konum, boyut ve içerik kalıcılığı
- Zaman aşımı ve geçersiz yanıt için anlaşılır hata mesajları

Yerel oturum aynı tarayıcıda kullanıcı adına göre kayıtları ayırır. Parola doğrulaması veya cihazlar arası eşitleme sağlamaz.

## Kurulum

Node.js 20 veya üstü gerekir. Proje çalışma zamanında ek paket gerektirmez.

```sh
npm start
```

Tarayıcıda http://localhost:3000 adresini aç. Windows ortamında Node dosya yolu çözümlemesi izin hatası verirse `node --preserve-symlinks-main --preserve-symlinks server.mjs` komutunu kullan.

Gemini kullanmak için `.env.example` dosyasını `.env` olarak kopyala ve `GEMINI_API_KEY` değerini kendi anahtarınla doldur. Sunucuyu yeniden başlat. Anahtar yokken sınırlı yerel yorumlama çalışır. Gemini bağlantısı örnek geri sayım ve not istekleriyle doğrulandı.

## Mimari

Tarayıcı → `/api/generate` → Gemini veya yerel yorumlayıcı → JSON doğrulama → kutu bileşeni. Tuval verisi kullanıcı adına göre localStorage içinde tutulur. Hava durumu için şehir adı Open-Meteo hizmetine gönderilir.

Model `gemini-3.5-flash-lite` olarak sabittir. Sıcaklık 0 ve JSON yanıt biçimi kullanılır. Model çıktısı yine de her çağrıda aynı olmayabilir. [Google fiyatları](https://aistudio.google.com/docs/pricing) üzerinden standart ücretli tarifede 1.000 giriş ve 300 çıkış tokenı için yaklaşık 0,00105 USD hesaplanır. Düşünme tokenları maliyeti artırabilir. Ücretsiz katmanın kullanılabilirliği hesaba bağlıdır.

## Testler

```sh
npm test
```

15 test geçti. Tarayıcıda Gemini önizlemesi, reddetme, saklama, taşıma, boyutlandırma, düzenleme, silme ve yenileme de denendi. 14 model kontrolü ve bir kayıtlı ekran görüntüsü karşılaştırması bulunur. 10 örnek `golden.json` içindedir. Golden testler yerel yorumlayıcının tam çıktısını ve türünü doğrular. Ekran görüntüsü testi aynı sabit boş tuvalden alınmış iki JPEG dosyasını karşılaştırır. Yeni bir tarayıcı sürümünde karşılaştırma için aynı boyutta yeni görüntüyü `screenshots/empty-check.jpg` olarak kaydet ve testi çalıştır.

## Görüntüler

![Boş tuval](screenshots/empty-gemini.jpg)

![Dört kutulu tuval](screenshots/filled-gemini.jpg)

![Gemini kutu önizlemesi](screenshots/preview-gemini.jpg)

## Vercel yayını

Projeyi GitHub'a yükledikten sonra Vercel'de içe aktar. Framework olarak Other seç, build komutunu boş bırak. `api/generate.js` sunucusuz işlev olarak çalışır. Gemini için Vercel ortam değişkenlerine `GEMINI_API_KEY` ekle ve yeniden yayımla. Yayın sonrasında canlı adreste giriş ve kutu oluşturmayı dene. Yalnızca statik barındırma API işlevini çalıştırmaz.

## Teslim

Demo akışı `DEMO.md` içindedir. [Demo videosunu izle](https://youtu.be/P1aaZeBTDnw).
