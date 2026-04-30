# uzmanlarplatform.com — SEO Strateji Sunumu

**Apple Keynote estetiğinde, React + Vite + Framer Motion ile yazılmış 33 slaytlık premium interaktif sunum.**

| | |
|---|---|
| **Hazırlayan** | Bayraktar Digital |
| **Hazırlanan** | Uzmanlar Platform A.Ş. |
| **Tarih** | Mayıs 2026 |
| **Sürüm** | v1.0 |
| **Tech Stack** | Vite 6 · React 18 · TypeScript · Tailwind CSS · Framer Motion · Recharts |
| **Tipografi** | SF Pro Display (Apple sistem fontu) |
| **Deploy** | Vercel (statik build) |

---

## Yerel Geliştirme

```powershell
npm install      # bağımlılıkları kur (ilk seferde)
npm run dev      # http://localhost:5173 dev server (HMR)
npm run build    # production build → dist/
npm run preview  # build edilmiş sunumu lokalde aç (http://localhost:4173)
```

> Build sonucu `dist/` klasörüne çıkar. Toplam ~240 KB gzipped JS.

---

## Sunum Kontrolleri

| Tuş | İşlev |
|---|---|
| `→` `Space` `PgDn` | Sonraki slayt |
| `←` `PgUp` | Önceki slayt |
| `Home` | İlk slayt |
| `End` | Son slayt |
| `O` `Esc` | Genel görünüm (overview) |
| `F` | Tam ekran (fullscreen) |
| Mouse wheel / trackpad scroll | İleri / geri (debounced) |
| Touch swipe | Sol / sağ |
| URL hash `#/12` | Direkt slayt 12'ye git |

---

## Vercel Deploy

Repo'yu kendi GitHub'ınızda açın → Vercel'e bağlayın → otomatik build. Manuel CLI deploy de mümkün.

### Yöntem A: GitHub → Vercel (önerilen, otomatik deploy)

```powershell
git init
git add .
git commit -m "feat: ilk sürüm — Apple Keynote tarzı SEO sunumu"
git branch -M main
git remote add origin https://github.com/<kullanici>/<repo>.git
git push -u origin main
```

Sonra Vercel dashboard:
1. **New Project** → GitHub repo seç → Import.
2. **Framework preset:** Vite (otomatik tespit eder).
3. **Build Command:** `npm run build` (varsayılan).
4. **Output Directory:** `dist` (varsayılan).
5. **Deploy.** ~30 saniye sonra `<repo>.vercel.app` üzerinde canlı.

### Yöntem B: Vercel CLI

```powershell
npx vercel login        # bir kez yapın
npx vercel deploy       # preview deploy (her seferinde yeni URL)
npx vercel deploy --prod # production deploy (sabit URL)
```

> `vercel.json` zaten kurulu — SPA fallback + font cache header'ları + asset cache hazır.

---

## Müşteriye Link Paylaşımı

Vercel deploy sonrası size verilen URL şöyle olacak:

```
https://uzmanlarplatform-seo-sunum.vercel.app
```

Bu link **direkt müşteri şirket sahibine gönderilebilir**:
- Tarayıcı (Chrome/Safari/Edge/Firefox) açar, sıfır kurulum.
- Mobile + tablet + desktop hepsinde çalışır (responsive).
- Belirli slayta link verilebilir: `.../#/12` (12. slayt).
- F tuşu ile tam ekran sunabilir.
- O tuşu ile tüm slaytları görür.

### PDF olarak da indirilebilir

Sunumu PDF'e dönüştürmek isterseniz tarayıcıdan `Ctrl+P` → "PDF olarak kaydet" → arka plan grafikleri **açık** → A4 yatay (landscape).

---

## Klasör Yapısı

```
uzmanlarplatform_seo_sunum/
├── public/
│   ├── fonts/                  # SF Pro Display .otf dosyaları
│   └── data/
│       ├── competitors.json    # 27 firma × 12 metrik
│       └── keywords.json       # 54 anahtar kelime havuzu
├── src/
│   ├── main.tsx                # entry
│   ├── App.tsx                 # data yükleme + presentation
│   ├── index.css               # Tailwind + SF Pro @font-face + Apple utility
│   ├── lib/
│   │   ├── utils.ts            # cn() + formatNumber()
│   │   └── data.ts             # typed JSON loaders
│   ├── hooks/
│   │   ├── use-keyboard-nav.ts
│   │   └── use-count-up.ts
│   ├── components/
│   │   ├── presentation/       # Slide controller + transitions
│   │   ├── primitives/         # KPI, Glass, Pill, Reveal, Table, Score
│   │   └── charts/             # 9 Recharts grafiği
│   └── slides/
│       ├── index.ts            # slide registry (33 slayt)
│       ├── 01-cover.tsx        # ... 28-next-steps.tsx
│       └── section-divider.tsx # 5 bölüm ayırıcı
├── _old/                       # eski Reveal.js sunum referans amaçlı (deploy edilmiyor)
├── dist/                       # build çıktısı (vercel buradan deploy eder)
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── README.md
```

---

## Tasarım Felsefesi

**Apple Keynote 12** referansıyla yazıldı:
- **SF Pro Display** tipografi (400/500/700/800-italic).
- Hero başlıklar `clamp(64px, 9vw, 180px)`.
- Tek vurgu rengi (`#ff6a00` — vinç sektörü turuncu).
- Bol whitespace, asimetrik 12-column grid.
- Subtle mesh gradient backgrounds.
- Framer Motion ile zariff slayt geçişleri (300ms `cubic-bezier(0.16, 1, 0.3, 1)` Apple spring).
- Stagger reveal alt elementler 60-80ms aralıkla.
- Number reveal: count-up animation `useInView` triggered.
- Recharts grafikler dataset draw-line + opacity.

---

## Sunum Akışı (33 slayt — yaklaşık 50-60 dakika)

| # | Slayt | Bölüm |
|---|---|---|
| 01 | Kapak | Açılış |
| 02 | Yönetici Özeti — 3 Kritik Bulgu | Açılış |
| 03 | Vinç Sektörü Global Pazar | Açılış |
| 04 | Uzmanlar Platform Profili | Açılış |
| 05 | Cevaplayacağımız 4 Soru | Açılış |
| 06 | (Bölüm Ayırıcı: Teşhis) | Bölüm 02 |
| 07 | Lighthouse Skorları | Mevcut Durum |
| 08 | Teknik SEO Denetimi (12 madde) | Mevcut Durum |
| 09 | İçerik Denetimi (Pros/Cons) | Mevcut Durum |
| 10 | Backlink ve Otorite Profili | Mevcut Durum |
| 11 | (Bölüm Ayırıcı: Yerel) | Bölüm 03 |
| 12 | Türkiye 13 Firma DR + Trafik | Yerel Rakip |
| 13 | Hidrokon + Arnikon + Erkin Radar | Yerel Rakip |
| 14 | Erkin · Paksan · MPG · Güralp | Yerel Rakip |
| 15 | AWP Segmenti (uzmanlar liderlik alanı) | Yerel Rakip |
| 16 | Anahtar Kelime Gap Haritası TR | Yerel Rakip |
| 17 | SERP Anatomisi: "Araç Üstü Vinç" | Yerel Rakip |
| 18 | (Bölüm Ayırıcı: Global) | Bölüm 04 |
| 19 | Global 13 Firma DR + Trafik | Global Rakip |
| 20 | Palfinger + Hiab Çoklu Dil | Global Rakip |
| 21 | Liebherr + Tadano Otorite | Global Rakip |
| 22 | Knuckle Boom Bubble Matrisi | Global Rakip |
| 23 | Global Anahtar Kelime Gap | Global Rakip |
| 24 | (Bölüm Ayırıcı: Strateji) | Bölüm 05 |
| 25 | 4 Sütunlu Strateji Çerçevesi | Strateji |
| 26 | Yeni Site Bilgi Mimarisi | Strateji |
| 27 | 9 UX/UI Bileşeni | Strateji |
| 28 | 12 Aylık İçerik Takvimi | Strateji |
| 29 | 90/180/365 Yol Haritası | Strateji |
| 30 | KPI Çerçevesi (16 metrik) | Strateji |
| 31 | (Bölüm Ayırıcı: Yatırım) | Bölüm 06 |
| 32 | Ücretsiz vs Profesyonel Araç | Yatırım |
| 33 | İlk 30 Gün Teslim Paketi | Yatırım |

---

## Veri Kaynakları ve Metodoloji

Bu sunumdaki sayısal veriler aşağıdaki **ücretsiz** araçlardan toplandı:

- Google PageSpeed Insights / Lighthouse — Core Web Vitals
- Ahrefs Backlink Checker (Free) — DR + Top 100 backlink
- SimilarWeb Free — aylık trafik tahmini, ülke dağılımı
- Ubersuggest Free — anahtar kelime keşif (3 sorgu/gün)
- Screaming Frog SEO Spider Free — 500 URL crawl
- Google Trends + Keyword Surfer — anahtar kelime hacmi
- BuiltWith / Wappalyzer — rakip teknoloji yığını
- Schema.org Validator + Rich Results Test
- GTmetrix · Wayback Machine
- Manuel SERP gözlemi — `site:domain.com` Google operatörü

> **Sapma payı:** Profesyonel araçlarla (Ahrefs, SEMrush) yapılan ölçümlere göre **±%15-20** sapma. İş alındıktan sonra profesyonel araçlarla yeniden ölçüm yapılarak değerler kalibre edilecektir.

---

## Müşteriyle Konuşulacak 4 Karar Noktası

Sunum sırasında veya sonunda müşteriden net cevap almamız gereken 4 soru:

1. **Sözleşme süresi:** 6 ay mı, 12 ay mı, 24 ay mı? (12 ay önerilen)
2. **Yeni site bütçesi/takvimi:** İlk 90 gün mevcut sitenin acil düzeltmesi mi, yoksa direkt yeni site Sprint 0'da mı başlasın?
3. **Çoklu dil önceliği:** TR + EN sonrası hangi 5 dil ve hangi sıraya göre? (Önerimiz: DE → RU → AR → ES → FR)
4. **İçerik onay süreci:** Mühendislik ekibi blog/vaka çalışmalarını kim onaylıyor, SLA kaç gün?

---

## Notlar

- **`_old/`** klasörü ilk yapılan Reveal.js versiyonunu içerir (referans amaçlı). Vercel build'ine dahil edilmez (`.gitignore`'da hariç tutulmuştur).
- Sunum **Türkçe**. İngilizce versiyon istenirse `src/slides/`'taki tüm `.tsx` dosyalarındaki metin geçişleri çevrilir (~2 saatlik iş).
- Renkleri/marka kimliğini değiştirmek için `tailwind.config.ts` ve `src/index.css` düzenlenir.

---

**Bayraktar Digital** · Stratejik SEO Danışmanlığı · uzmanlarplatform.com özel projesi · Mayıs 2026
