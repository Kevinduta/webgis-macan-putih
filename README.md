# StoryMap & WebGIS: Jejak Keraton Macan Putih

Aplikasi *storymap* dan WebGIS interaktif untuk menelusuri jejak sejarah, sebaran situs, batas wilayah, dokumen peta, dan dokumentasi lapangan di **Desa Macan Putih, Kecamatan Kabat, Kabupaten Banyuwangi**

## Fitur Utama

* **Hero Slider Lukisan Sejarah:** Menampilkan ilustrasi dan lukisan historis terkait Candi/Reruntuhan Macan Putih (karya Johannes Müller, A.J. Payen, serta ilustrasi Eropa) dengan kontrol navigasi *prev/next*, *dots*, *caption*, dan *auto-slide*.
* **Narasi StoryMap:** Ulasan ringkas mengenai *Prabu Tawangalun II*, *Reruntuhan Kraton*, *Petilasan*, dan *Plecutan*.
* **Peta Interaktif (Leaflet):**
  * **4 Basemap:** OpenStreetMap, Google Maps, Google Satellite, dan Esri Satelit.
  * **Layer GeoJSON:** Titik situs sejarah (`situs-sejarah-mp.geojson`), batas dusun (`batas-dusun-mp.geojson`), dan batas desa (`batas-desa-bwi.geojson`).
  * **Kontrol & Navigasi:** *Layer control*, legenda, skala metrik, koordinat kursor *real-time*, tombol *Reset View*, pencarian situs langsung, serta sinkronisasi klik antara baris tabel dan titik di peta.
* **Dokumen Peta & Galeri Lapangan:** Tautan berkas peta PDF hasil kegiatan KKN dan galeri foto lapangan dengan *modal preview* (mendukung navigasi tombol dan *keyboard*).

## Struktur Folder

```text
webgis-macan-putih/
├── css/
│   └── style.css
├── data/
│   ├── situs-sejarah-mp.geojson
│   ├── batas-dusun-mp.geojson
│   └── batas-desa-bwi.geojson
├── galeri/
│   └── galeri-01.jpg ... galeri-62.jpg
├── img/
│   ├── hero-*.jpeg / *.jpg
│   └── logo-*.png
├── js/
│   └── app.js
├── maps/
│   ├── peta-situs-sejarah.pdf
│   ├── papan-informasi-situs.pdf
│   ├── peta-keterjangkauan-sd.pdf
│   ├── peta-keterjangkauan-smp.pdf
│   └── peta-penggunaan-lahan.pdf
├── index.html
└── README.md