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

## 3) TURN sunucusu (önerilen: Cloudflare Realtime TURN)
Railway UDP trafiğini desteklemediği için TURN sunucusunu (coturn) orada çalıştıramazsın.
Farklı ağlardaki (ev wifi, mobil veri, okul ağı) öğrencilerin bir kısmı TURN olmadan bağlanamaz.

Cloudflare Realtime TURN'ün ücretsiz kotası ayda 1.000 GB; aşarsan GB başına 0,05 $ ücretlendirilir.
Küçük bir ders grubu için bu kota çok geniştir.

1. dash.cloudflare.com adresinde hesap aç / giriş yap.
2. Şu bağlantıyla Realtime (TURN) sayfasına git: `https://dash.cloudflare.com/?to=/:account/calls`
3. **Create TURN key** ile bir anahtar oluştur. Ekranda **Key ID** ve **API token** görünür; token'ı sadece bir kez gösterir, kopyalayıp sakla.
4. Railway'de **Variables** sekmesine şunları ekle:

| Değişken | Değer |
|---|---|
| `CF_TURN_KEY_ID` | Cloudflare'deki Key ID |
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

## 5) Güncelleme
Kodu değiştirip `git add . && git commit -m "..." && git push` yapman yeterli; Railway otomatik yeniden yayınlar.

## Notlar
- Bağlantı koparsa istemciler otomatik yeniden bağlanır. Railway'e yeni kod gönderdiğinde (yeniden yayın) açık
  dersler kısa süre kesilir; herkes otomatik yeniden girer ama tahta içeriği sıfırlanır ve öğretmen yetkisi
  ilk giren kişiye geçer. Ders saatlerinde yeniden yayın yapma.
- Odaya kodu bilen herkes girebilir. Kodu sadece öğrencilerinle paylaş.
- Ücretsiz/deneme planlarda kullanım limiti vardır; ders saatlerinde kaynak kullanımına bak.
- Sorun olursa Railway'de **Deploy Logs** sekmesine bak; tarayıcıda F12 → Console de ipucu verir.
