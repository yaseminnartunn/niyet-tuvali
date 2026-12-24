# Niyet Tuvali

**Türkçe istekleri kişisel, düzenlenebilir bir AI çalışma alanına dönüştüren projem.** ✨

Niyet Tuvali’ni, kullanıcıların kendi çalışma alanlarını doğal bir dille oluşturabilmesi için geliştirdim. Gemini ile yazılan isteği yapılandırılmış bir kutu tanımına dönüştürüyorum. Kullanıcı öneriyi önizleyip onaylayarak boş tuvalini ihtiyaçlarına göre şekillendirebiliyor.

| Canlı uygulama | Kaynak kod | Demo |
| --- | --- | --- |
| [Vercel'de aç](https://niyet-tuvali-gamma.vercel.app/) | [GitHub](https://github.com/yaseminnartunn/niyet-tuvali) | [YouTube videosu](https://youtu.be/P1aaZeBTDnw) |

## 🚀 Hızlı deneme

1. Canlı uygulamayı aç ve yeni bir kullanıcı adıyla giriş yap.
2. **Bugünkü görevler: Ders çalış, Kitap oku** isteğini yazıp **Oluştur** düğmesine bas.
3. **Saklayayım mı?** önizlemesinde **Evet, sakla** seç.
4. **Not: Haftalık hedeflerim** ve **Yerel saat koy** istekleriyle yeni kutular ekle.
5. Bir kutuyu başlığından sürükle, sağ alt köşesinden boyutlandır. Düzenleme düğmesiyle yeni bir istek yaz veya silme düğmesiyle kaldır.
6. Sayfayı yenile ve kalan kutuların konumlarını kontrol et. Yeni bir öneride **Hayır** seçerek reddetmeyi dene.

## 🖼️ Ekran görüntüleri

| İlk giriş | Kişiselleştirilmiş tuval |
| --- | --- |
| ![Boş tuval](screenshots/empty-gemini.jpg) | ![Dört kutulu tuval](screenshots/filled-gemini.jpg) |

### Gemini önizlemesi

![Kutu onay penceresi](screenshots/preview-gemini.jpg)

## 🎯 Ders ölçütleri

Hocamızın belirlediği ölçütleri uygulamada şu şekilde karşıladım.

| Ölçüt | Uygulamadaki karşılığı |
| --- | --- |
| Z1 · Giriş | Kullanıcı adına göre bu tarayıcıda ayrı yerel oturum ve tuval |
| Z2 · Boş tuval | Yeni kullanıcı için sıfır hazır kutu |
| Z3 · Niyetten kutu | Türkçe istekten not, görev, geri sayım, saat, bağlantı veya hava durumu |
| Z4 · Onay | Önizlemede Evet ile kaydetme, Hayır ile kapatma |
| Z5 · Yerleşim | Başlıktan sürükleme ve sağ alt köşeden boyutlandırma |
| Z6 · Düzenleme | Kutuyu seçip yeni istekle güncelleme ve silme |
| Z7 · Kalıcılık | İçerik, konum ve boyutların localStorage ile saklanması |
| Z8 · Yayın | [Vercel canlı uygulaması](https://niyet-tuvali-gamma.vercel.app/) |
| Z9 · Hata yönetimi | Geçersiz tanım, zaman aşımı ve hizmet hatalarında kullanıcıya mesaj gösterme |

Yerel oturum parola doğrulaması yapmaz ve cihazlar arasında eşitleme sağlamaz. Aynı tarayıcıda aynı kullanıcı adıyla önceki tuval açılır.

## 🛠️ Mimari ve teknolojiler

```text
Kullanıcı isteği
      |
      v
Tarayıcı arayüzü (HTML, CSS, JavaScript)
      |
      v
POST /api/generate
      |
      v
Gemini JSON yanıtı veya yerel yorumlayıcı
      |
      v
Kutu tanımı doğrulama
      |
      v
Önizleme ve kullanıcı onayı
      |
      v
Tuval bileşenleri --> localStorage
```

- **Arayüz** · HTML, CSS Grid ve vanilla JavaScript
- **Sunucu** · Node.js ve Vercel sunucusuz işlevi
- **AI** · Gemini API, `gemini-3.5-flash-lite`, JSON yanıtı ve `temperature: 0`
- **Veri** · Tarayıcıda localStorage, hava durumu için Open-Meteo
- **Test** · Node.js test çalıştırıcısı, golden set ve kayıtlı görsel karşılaştırması

Gemini’den bir kutu tanımı alıyorum. Uygulamada tanımı doğrulayıp hazırladığım bileşenlerle gösteriyorum. Yerelde API anahtarı olmadığında örnek istekler için sınırlı bir yorumlayıcı da ekledim. Sıcaklığın sıfır olması yanıtların her çağrıda birebir aynı olacağını garanti etmez.

### Tahmini sorgu maliyeti

[Google'ın standart fiyat tablosuna](https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite) göre 1 milyon giriş tokenı 0,30 USD, düşünme tokenları dahil 1 milyon çıkış tokenı 2,50 USD'dir. Örnek olarak 1.000 giriş ve 300 toplam çıkış tokenı için maliyet yaklaşık **0,00105 USD** olur. Gerçek maliyet token sayısına, kullanım katmanına ve güncel fiyatlara bağlıdır.

## 💻 Yerelde çalıştırma

Node.js 20 veya üstü gerekir. Çalışma zamanında ek paket kurulumu gerekmez.

```sh
npm start
```

Tarayıcıda `http://localhost:3000` adresini aç.

Gemini ile çalıştırmak için `.env.example` dosyasını `.env` olarak kopyala ve `GEMINI_API_KEY` değerini kendi anahtarınla doldur. Sunucuyu yeniden başlat. Anahtarın bulunduğu `.env` dosyası Git tarafından izlenmez.

Vercel'de projeyi içe aktar, Framework Preset olarak **Other** seç ve Production ortamına `GEMINI_API_KEY` değişkenini ekle. `vercel.json` içindeki derleme komutu statik dosyaları `public/` dizinine hazırlar. `api/generate.js` sunucusuz işlevi sağlar. Değişkeni ekledikten sonra yeniden yayımla.

## 🧪 Testler ve sonuçlar

```sh
npm test
```

Son yerel çalıştırmada **15 test geçti, 0 test başarısız oldu**. Testleri `npm test` ile tekrar çalıştırabilirsin.

| Kontrol | Kapsam |
| --- | --- |
| Golden set | `golden.json` içindeki 10 Türkçe istek için kutu türü ve beklenen tanım |
| Tanım ve düzenleme | Geçersiz tanım, eksik tarih, görev ekleme ve geri sayım düzenleme |
| Görsel karşılaştırma | `empty.jpg` ve `empty-check.jpg` dosyalarının birebir karşılaştırılması |

Görsel testinde kayıtlı iki dosyayı karşılaştırıyorum. Test tarayıcıyı otomatik açıp yeni ekran görüntüsü üretmiyor. Golden testlerinde yerel yorumlayıcıyı sınadım. Canlı Gemini yanıtını ayrıca tarayıcıda bir not isteğiyle denedim.

## 📁 Dosya rehberi

| Dosya | Görev |
| --- | --- |
| `canvas-client.js` | Tuval, etkileşimler ve yerel kayıt |
| `model.js` | Kutu tanımı doğrulama ve yerel yorumlama |
| `api/generate.js` | Vercel API işlevi ve Gemini isteği |
| `server.mjs` | Yerel geliştirme sunucusu |
| `golden.json`, `model.test.js` | Örnekler ve testler |
| `screenshots/` | Boş, dolu ve önizleme görüntüleri |
| `DEMO.md` | Demo çekim akışı |

## 🎬 Demo videosu

[Niyet Tuvali demo videosunu izle](https://youtu.be/P1aaZeBTDnw)
