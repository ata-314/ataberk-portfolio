# Otomasyon testi / Workflow test

Akış / Workflow ___   Sürüm / Version ___   Sorumlu / Owner ___   Tarih / Date ___

Yalnızca test verisi ve deneme hedefi kullan. Gerçek gönderimleri kapat.
Use synthetic records and a sandbox destination. Disable live delivery.

| Deneme / Case | Beklenen / Expected | Gözlem / Observed | Geçti / Pass |
| --- | --- | --- | --- |
| Yeni kayıt A / New record A | Tek çıktı / One output | | |
| A tekrar / Replay A | İkinci çıktı yok / No duplicate | | |
| Kimlik eksik / Missing ID | Gerekçeli ret / Rejected with reason | | |
| Hedef kapalı / Destination offline | Sınırlı tekrar ve uyarı / Bounded retry and alert | | |
| Hedef geri geldi / Destination restored | Eksik kayıt bir kez işlenir / Pending item delivered once | | |
| İzin kaldırıldı / Access revoked | Yazma durur / Writes stop | | |

- [ ] Kayıtlarda kişisel veri ve anahtar yok. Logs contain no personal data or secrets.
- [ ] Hatalı adımı buldum ve akışı durdurmayı denedim. I located the failed step and tested the stop control.
- [ ] Geri dönüş sürümünü kaydettim. I recorded the rollback version.

Açık sorun / Open issue ___   Tekrar test / Retest ___
