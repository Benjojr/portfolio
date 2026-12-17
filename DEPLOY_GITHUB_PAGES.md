# Deploy Website Portofolio ke GitHub Pages

Folder ini berisi website portofolio berbasis template **Clark v1.0.0** (Colorlib, lisensi CC BY 3.0 — kredit footer harap dipertahankan).

## Struktur Folder Siap Deploy
```text
website/
├── index.html
├── css/        (style Clark + custom.css)
├── fonts/      (ikon & font template)
├── js/         (portfolio.js vanilla JS ringan, tanpa jQuery bloat)
└── files/
    ├── CV_Ben_Jason_Metrodata_Technical_Consultant.pdf
    └── CV_Ben_Jason_XLSmart_AI_ML_Data.pdf
```

## Langkah Publish (5 Menit, Gratis)

1. Buka GitHub (`https://github.com/Benjojr`) dan buat repositori baru (publik) bernama **`Benjojr.github.io`** (atau **`portfolio`** jika ingin URL `https://benjojr.github.io/portfolio/`).
2. Buka PowerShell di dalam folder `C:\Users\benja\Downloads\Portfolio_CV_Ben_Jason\website`:
   ```powershell
   git init
   git add .
   git commit -m "Deploy Clark portfolio website and CVs"
   git branch -M main
   git remote add origin https://github.com/Benjojr/Benjojr.github.io.git
   git push -u origin main
   ```
3. Di GitHub repo -> **Settings** -> **Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` dan folder `/ (root)` -> klik **Save**.
4. Tunggu 1–2 menit lalu buka `https://benjojr.github.io/`.
5. Setelah live, ganti `[Portfolio]` pada file HTML CV di folder `../cv/` dengan link tersebut, lalu cetak/ekspor ulang PDF CV dan salin kembali ke `website/files/`.
