# Oda — kendi görüntülü ders uygulaman

WebRTC + Node.js ile yazılmış, online ders vermek için tasarlanmış toplantı uygulaması.

## Çalıştırma

```bash
npm install
npm start
```

Tarayıcıda `http://localhost:3000` aç. Aynı bilgisayarda iki sekme açıp aynı oda koduyla girerek dene.

## Özellikler

**Toplantı**

- Oda kodu / davet bağlantısı (`/r/abc-defg-hij`)
- Girişte kamera önizleme, mikrofon seviyesi, cihaz seçimi; toplantı sırasında da kamera/mikrofon/hoparlör değiştirilebilir (üst çubuktaki ayar simgesi)
- Mikrofon ve kamera aç/kapa, ekran paylaşımı, konuşan kişi vurgusu, katılımcıyı sabitleme
- Sohbet, el kaldırma, emoji tepkileri
- **Öğretmen anahtarı:** Odayı sadece `TEACHER_KEY` ile giren öğretmen açabilir. Öğrenciler sadece bağlantıyla katılır.
  Öğretmen düşse bile yöneticilik asla öğrenciye geçmez.
- Öğretmen araçları: öğrencileri sessize al, katılımcı çıkar, **odayı kilitle**, **dersi herkes için bitir**
- Telefonda geri tuşuna basınca "Dersten ayrılmak istiyor musun?" sorulur; sayfa yenilenir/dönerse bağlantılar kendiliğinden onarılır
- Öğrenci erken girerse "Öğretmen henüz girmedi" görür ve öğretmen girince otomatik katılır
- Bağlantı kalitesi göstergesi (sorun varsa kutuda belirir) ve zayıf bağlantıda uyarı

**Ders araçları**

- **Beyaz tahta:** kalem, fosforlu kalem, silgi, çizgi/ok/dikdörtgen/elips, yazı, lazer işaretçi, 6 renk, 3 kalınlık,
  geri al/yinele, çok sayfa, PNG olarak kaydetme. Herkeste anlık eşitlenir, sonradan katılanlar da görür.
- **Ekran üzerine kalem:** ekran paylaşılınca kalem otomatik açılır. Hangi ekranı/pencereyi/sekmeyi paylaşırsan paylaş,
  çizimler izleyenlerde paylaşılan görüntünün üstünde görünür. Paylaşım bitince çizimler silinir.
- **Mola modu:** öğretmen 5/10/15/30 dk veya özel süre seçer; herkeste geri sayım ekranı açılır, öğrencilerin
  mikrofonu kapanır, süre bitince ders otomatik devam eder. +5 dk uzatma ve erken bitirme var.
- **İzin kontrolü:** varsayılan olarak sadece öğretmen çizer. "Öğrenciler çizebilsin" ile herkese açılır.
  Öğrenciler yalnızca kendi çizdiklerini silebilir.

- **Belge gösterimi:** PDF veya resmi tahtaya yükle (dosya simgesi). Öğrenci aynı sayfayı görür, üstüne kalemle yazılır.
  Pencere paylaşmak gerekmez, küçültme/arkada kalma sorunu olmaz. Tahta belgenin oranına uyar (telefonda dikey PDF ekranı doldurur).
- **Dersi kaydet:** tüm tahta sayfalarını (belge + çizimler) tek PDF olarak indir; ya da tek sayfayı PNG olarak kaydet.
- **Sohbette kod:** ` ``` ` ile kod bloğu (kopyala düğmeli), `` `kod` `` ile satır içi kod, bağlantılar tıklanabilir; Shift+Enter yeni satır.

**Dayanıklılık**

- Bağlantı koparsa otomatik yeniden bağlanır; 60 saniye içinde dönen kişi aynı oturumdan devam eder
  (görüntü/ses kesilmez, kimse "ayrıldı" görmez). Sunucu yeniden başlarsa öğretmen otomatik geri girer, öğrenciler "Öğretmenin dönmesi bekleniyor" görüp kendiliğinden katılır.
- Kalp atışı ile sessizce ölen bağlantılar fark edilir; telefon uykudan dönünce/ağ gelince hemen toparlanır.
- Medya bağlantısı koparsa ICE otomatik yenilenir.

**Kısayollar:** M mikrofon, V kamera, S paylaşım, K kalem, H el, C sohbet, P katılımcılar, W tahta (öğretmen), Ctrl+Z geri al

## Ekran üzerine kalem hakkında önemli not

Bir web sitesi, başka programların (PowerPoint, PDF okuyucu vb.) üstüne çizemez; bunu sadece masaüstü uygulamaları yapabilir.
Bu yüzden kalem, paylaşılan görüntünün **uygulama içindeki önizlemesi üzerinde** çalışır: öğretmen kendi kutusunda
paylaştığı ekranı görür ve üzerine çizer; izleyenler çizimi paylaşılan ekranın üstünde görür.
Tüm ekranı paylaşırsan önizleme iç içe görünebilir; mümkünse tek pencere/sekme paylaşmak daha temizdir.

## Başka cihazlardan / internetten erişim

1. **HTTPS şart.** Railway bunu otomatik sağlar. Kendi sunucunda: `SSL_KEY=key.pem SSL_CERT=cert.pem npm start`
2. **TURN sunucusu.** Farklı ağlardaki bazı kişiler STUN ile bağlanamaz. `DEPLOY.md` içinde adımlar var.

## Güvenlik

- Sadece `TEACHER_KEY` ile oda açılabilir; hatalı anahtar denemesi sınırlıdır (8 deneme sonrası 10 dk engel).
- Güvenlik başlıkları açık: içerik güvenlik politikası (CSP), `X-Frame-Options`, `nosniff`, `Permissions-Policy`; arama motorlarına kapalı.
- Sohbet metni güvenli çizilir (HTML çalıştırılmaz). Belge yükleme sadece öğretmene açık ve JPEG/boyut denetimlidir.
- Uygulama dosyaları her açılışta güncelliği kontrol edilir; yeni sürüm yayınlayınca kullanıcılar eski dosyada kalmaz.

## Test

```bash
npm test
```

Sunucuyu ayrı bir portta başlatıp 30'dan fazla kuralı denetler (anahtar, yönetici, kilit, belge yetkisi, hız sınırı, güvenlik başlıkları).

## Ayarlar (ortam değişkenleri)

| Değişken                                              | Açıklama                                               | Varsayılan |
| ----------------------------------------------------- | ------------------------------------------------------ | ---------- |
| `PORT`                                                | Sunucu portu                                           | 3000       |
| `TEACHER_KEY`                                         | **Zorunlu.** Oda açma anahtarı (öğretmen girişi)       | yok        |
| `KEY_FAIL_LIMIT`                                      | Engellemeden önce izin verilen hatalı anahtar denemesi | 8          |
| `MAX_PEERS`                                           | Oda başına en fazla kişi                               | 8          |
| `GRACE_MS`                                            | Kopan kişi için oturumun saklanma süresi (ms)          | 60000      |
| `CF_TURN_KEY_ID`, `CF_TURN_API_TOKEN`                 | Cloudflare Realtime TURN (önerilen)                    | yok        |
| `TURN_API_URL` / `TURN_URL`, `TURN_USER`, `TURN_PASS` | Diğer TURN sağlayıcıları                               | yok        |

## Sınırlar

- Mesh mimarisi: herkes herkese doğrudan bağlanır. 6-8 kişiye kadar rahat çalışır.
  Daha kalabalık dersler için bir SFU (LiveKit, mediasoup) gerekir.
- Oda bilgileri sunucu belleğindedir; sunucu yeniden başlarsa tahta içeriği ve açık odalar sıfırlanır
  (kullanıcılar otomatik yeniden girer, öğretmen yetkisi ilk giren kişiye geçer).
- Kayıt, sanal arka plan, bekleme odası, şifreli oda, PDF/slayt yükleme henüz yok.

## Dosyalar

- `server.js` — Express + WebSocket sinyal sunucusu (odalar, oturum devamı, tahta, mola)
- `public/index.html`, `public/style.css`, `public/app.js` — arayüz ve WebRTC istemcisi
- `DEPLOY.md` — GitHub + Railway ile yayına alma

## Yol haritası (henüz yok)

- Ders kaydı (video), sohbetten dosya gönderme, ekran paylaşırken sekme sesi
- 8 kişiden kalabalık sınıflar için SFU (LiveKit)
- Arka plan bulanıklaştırma, ders notlarının kalıcı saklanması, randevu/takvim
