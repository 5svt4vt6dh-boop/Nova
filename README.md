# Nova — başlangıç sürümü

Türkçe, koyu temalı ve iPhone'a ana ekrandan eklenebilen kişisel asistan arayüzü.

## Şu an çalışanlar
- Mobil uyumlu koyu arayüz
- Sohbet mesajlarını bu cihazın tarayıcı depolamasında tutma
- Sohbet geçmişini temizleme
- Uygulama kabuğunu çevrimdışı önbelleğe alma
- PWA manifesti

## Henüz bulunmayanlar
Bu sürüm gerçek bir yapay zekâ modeli içermez. Mesajlara verilen açıklama, AI bağlantısının henüz kurulmadığını belirtir. Gerçek sohbet için bir model/API ve anahtarı tarayıcıya koymadan yöneten küçük bir sunucu gerekir. API anahtarını hiçbir zaman bu depoya veya istemci JavaScript dosyalarına eklemeyin.

## Yayınlama
GitHub deposunda Settings → Pages → Build and deployment bölümünden Deploy from a branch, branch `main`, folder `/(root)` seçilerek yayınlanabilir. Yayın URL'si oluştuktan sonra iPhone Safari'de açıp Paylaş → Ana Ekrana Ekle seçilebilir.

## Güvenlik
Sohbetler bu cihazın localStorage alanında tutulur. Tarayıcı verileri silinirse sohbet geçmişi de silinebilir. Bu uygulama şu anda herhangi bir bulut yedeklemesi yapmaz.