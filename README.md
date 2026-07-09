# WEBGIS LAYANAN KESEHATAN KLIRONG

Struktur sudah sesuai permintaan:

WEBGIS_LAYANAN_KESEHATAN_KLIRONG
├── css
│   ├── edukasi.css
│   ├── map.css
│   └── style.css
├── data
│   ├── administrasi_klirong.geojson
│   ├── fasilitas_kesehatan.js
│   ├── jalan_klirong.geojson
│   └── sungai_klirong.geojson
├── js
│   ├── main.js
│   └── map.js
├── edukasi.html
├── index.html
└── map.html

Cara menjalankan:
1. Extract ZIP.
2. Buka folder di VS Code.
3. Klik kanan index.html.
4. Pilih Open with Live Server.

Catatan:
- Peta memakai Leaflet dan OpenStreetMap, jadi tidak butuh token Mapbox.
- File GeoJSON administrasi, jalan, dan sungai di ZIP ini bersifat indikatif.
- Untuk data final, timpa tiga file GeoJSON tersebut dengan data resmi Klirong.
- Tambah titik layanan kesehatan di data/fasilitas_kesehatan.js.
