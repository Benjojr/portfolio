# Deploy Website Portofolio ke GitHub Pages

Folder ini 100% mandiri (HTML, CSS, dan vanilla JS kustom tanpa ketergantungan framework eksternal) dan siap langsung di-push ke repositori GitHub `portfolio` milikmu (`https://github.com/Benjojr/portfolio`).

## Struktur Folder Siap Deploy
```text
website/
├── index.html
├── css/styles.css
├── js/portfolio.js
├── images/
│   ├── ben-hero-almamater.png
│   └── ben-about-casual.png
└── files/
    ├── CV_Ben_Jason_Metrodata_Technical_Consultant.pdf
    └── CV_Ben_Jason_XLSmart_AI_ML_Data.pdf
```

## Langkah Publish ke `https://benjojr.github.io/portfolio/`

1. Buka PowerShell di dalam folder `C:\Users\benja\Downloads\Portfolio_CV_Ben_Jason\website`:
   ```powershell
   git init
   git add .
   git commit -m "Deploy custom portfolio website and CVs"
   git branch -M main
   git remote add origin https://github.com/Benjojr/portfolio.git
   git push -u origin main --force
   ```
   *(Gunakan `--force` hanya jika isi lama repo `portfolio` memang ingin diganti penuh oleh versi ini; atau `git pull --rebase` bila ingin menyimpan riwayat lama.)*
2. Di GitHub repo `Benjojr/portfolio` -> **Settings** -> **Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`, folder `/ (root)` -> klik **Save**.
3. Tunggu 1-2 menit lalu buka **`https://benjojr.github.io/portfolio/`**.
