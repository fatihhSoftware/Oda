# GitHub + Railway ile yayına alma

## 1) GitHub'a yükle

Proje klasöründe (içinde `package.json` olan klasör):

```bash
git init
git add .
git commit -m "Oda ilk sürüm"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/oda.git
git push -u origin main
```

(Önce github.com'da boş bir repo oluştur; "Private" seçebilirsin.)

## 2) Railway'de oluştur

1. railway.com → **New Project** → **Deploy from GitHub repo** → `oda` reposunu seç.
2. Deploy bitince projeye tıkla → **Settings → Networking → Generate Domain**.
3. Çıkan `https://....up.railway.app` adresi uygulamanın adresidir. HTTPS otomatik gelir,
   kamera/mikrofon ve WebSocket (`wss`) ek ayar olmadan çalışır.

`PORT` değişkenini Railway kendisi verir, ayarlaman gerekmez.

## 2.1) Öğretmen anahtarı (zorunlu)

Odayı sadece öğretmen açabilsin diye bir anahtar belirlemelisin. **Variables** sekmesine ekle:

| Değişken      | Değer                                                                               |
| ------------- | ----------------------------------------------------------------------------------- |
| `TEACHER_KEY` | En az 16 karakterlik, tahmin edilmesi zor bir parola (ör. `Mavi-Kedi-Tren-2026-x7`) |

- Bu değişken yoksa **kimse oda açamaz**; sunucu logda uyarır.
- Öğretmen ana sayfada (`/`) anahtarı girip dersi başlatır, sonra öğrencilere bağlantıyı gönderir.
- Öğrenciler anahtar girmeden, sadece bağlantıyla girer. Oda yokken girerlerse "Öğretmen henüz girmedi" görürler ve öğretmen girince kendiliğinden katılırlar.
- Hatalı anahtarı 8 kez deneyen kişi 10 dakika engellenir (`KEY_FAIL_LIMIT` ile değiştirilebilir).
- Anahtarı değiştirmek için Railway'de değeri güncelle; Railway yeniden yayınlar.

## 3) TURN sunucusu (önerilen: Cloudflare Realtime TURN)

Railway UDP trafiğini desteklemediği için TURN sunucusunu (coturn) orada çalıştıramazsın.
Farklı ağlardaki (ev wifi, mobil veri, okul ağı) öğrencilerin bir kısmı TURN olmadan bağlanamaz.

Cloudflare Realtime TURN'ün ücretsiz kotası ayda 1.000 GB; aşarsan GB başına 0,05 $ ücretlendirilir.
Küçük bir ders grubu için bu kota çok geniştir.

1. dash.cloudflare.com adresinde hesap aç / giriş yap.
2. Şu bağlantıyla Realtime (TURN) sayfasına git: `https://dash.cloudflare.com/?to=/:account/calls`
3. **Create TURN key** ile bir anahtar oluştur. Ekranda **Key ID** ve **API token** görünür; token'ı sadece bir kez gösterir, kopyalayıp sakla.
4. Railway'de **Variables** sekmesine şunları ekle:

| Değişken            | Değer                                                |
| ------------------- | ---------------------------------------------------- |
| `CF_TURN_KEY_ID`    | Cloudflare'deki Key ID                               |
| `CF_TURN_API_TOKEN` | Cloudflare'deki API token (gizli, kimseyle paylaşma) |

5. Eski Metered değişkenlerini (`TURN_URL`, `TURN_USER`, `TURN_PASS`, `TURN_API_URL`) sil.

Sunucu, her kullanıcı için 24 saat geçerli kısa ömürlü kimlik bilgisi üretir; token tarayıcıya hiç gitmez.
Cloudflare'de bir kullanım uyarısı (billing notification) kurmanı öneririm.

Başka bir TURN servisi kullanacaksan `TURN_API_URL` (sağlayıcının ICE listesi veren adresi) veya
`TURN_URL`, `TURN_USER`, `TURN_PASS` değişkenleri de desteklenir. Öncelik sırası: Cloudflare, `TURN_API_URL`, sabit değişkenler.

Kontrol: `https://ADRESİN/api/config` çıktısında `turn.cloudflare.com` adresleri görünmeli.

## 4) Test

- Telefonda mobil veriyle, bilgisayarda wifi ile aynı odaya gir. Birbirini görüyorlarsa TURN çalışıyor demektir.
- Kontrol adresi: `https://ADRESIN/health` → `ok` yazmalı.

## 4.1) Diğer ayarlar (isteğe bağlı)

| Değişken         | Açıklama                                                      | Varsayılan |
| ---------------- | ------------------------------------------------------------- | ---------- |
| `MAX_PEERS`      | Oda başına en fazla kişi (birebir ders için `2` yapabilirsin) | 8          |
| `GRACE_MS`       | Bağlantısı kopan kişinin yerinin saklanma süresi (ms)         | 60000      |
| `KEY_FAIL_LIMIT` | Engellemeden önce izin verilen hatalı anahtar denemesi        | 8          |

## 5) Güncelleme

Kodu değiştirip `git add . && git commit -m "..." && git push` yapman yeterli; Railway otomatik yeniden yayınlar.

## Notlar

- Bağlantı koparsa istemciler otomatik yeniden bağlanır. Railway'e yeni kod gönderdiğinde (yeniden yayın) açık
  dersler kısa süre kesilir. Öğretmen anahtarıyla otomatik geri girer, öğrenciler ekranda "Öğretmenin dönmesi
  bekleniyor" görür ve öğretmen dönünce kendiliğinden katılır. Tahta içeriği sıfırlanır. Yine de ders saatlerinde
  yeniden yayın yapma.
- Odaya bağlantıyı bilen herkes girebilir. Bağlantıyı sadece öğrencilerinle paylaş. Öğrenci katıldıktan sonra
  **Katılımcılar → Odayı kilitle** ile odayı kapatabilirsin; kilitliyken yeni kimse giremez.
- Kodu değiştirdikten sonra `npm test` ile temel kuralları (öğretmen anahtarı, yönetici yetkisi, kilit, belge yükleme) kontrol edebilirsin.
- Ücretsiz/deneme planlarda kullanım limiti vardır; ders saatlerinde kaynak kullanımına bak.
- Sorun olursa Railway'de **Deploy Logs** sekmesine bak; tarayıcıda F12 → Console de ipucu verir.

## Kalıcı disk (Volume) — tahta, ders geçmişi ve dosyalar için gerekli

Volume yoksa her yeni yayında bu veriler silinir.

1. Railway proje ekranında boş alana sağ tıkla (ya da ⌘K / Ctrl+K) ve **Volume** oluştur.
2. Bu uygulamanın servisine bağla.
3. Mount path olarak `/app/data` yaz ve yayınla. Uygulama yolu kendiliğinden algılar.
