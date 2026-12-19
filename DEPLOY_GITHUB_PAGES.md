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
│   ├── ben-about-casual.png
│   └── ben-about-oxford.webp
└── files/
    └── CV_Ben_Jason_Maruli_Ritonga.pdf
```

## Langkah Publish ke `https://benjojr.github.io/portfolio/`

1. Buka PowerShell di dalam folder `C:\Users\benja\Downloads\Portfolio_CV_Ben_Jason\website`:
   ```powershell
   git add index.html css js images files DEPLOY_GITHUB_PAGES.md
   git commit -m "Update portfolio website and unified CV"
   git push origin main
   ```
2. Di GitHub repo `Benjojr/portfolio` -> **Settings** -> **Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`, folder `/ (root)` -> klik **Save**.
3. Tunggu 1 sampai 2 menit lalu buka **`https://benjojr.github.io/portfolio/`**.
