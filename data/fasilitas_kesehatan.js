// ===== DATA FASILITAS KESEHATAN DESA KLIRONG =====
// Tambah titik baru cukup dengan menyalin format object di bawah.
// Format koordinat: lat = latitude, lng = longitude.

const fasilitasKesehatanData = [
  {
    id: 1,
    name: 'Posyandu Siwi Peni',
    type: 'Posyandu',
    lat: -7.73802485,
    lng: 109.62473162,
    radius: 500,
    status: 'Aktif',
    alamat: 'Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Posyandu Siwi Peni merupakan fasilitas pelayanan kesehatan berbasis masyarakat untuk pemantauan balita dan kegiatan kesehatan rutin.'
  },
  {
    id: 2,
    name: 'Posyandu Lansia RW 02',
    type: 'Posyandu',
    lat: -7.735950,
    lng: 109.623414,
    radius: 500,
    status: 'Aktif',
    alamat: 'Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Posyandu Lansia RW 02 merupakan fasilitas pelayanan kesehatan berbasis masyarakat untuk pemantauan lansia dan kegiatan kesehatan rutin.'
  },
  {
    id: 3,
    name: 'Apotek Indra Medika',
    type: 'Apotek',
    lat: -7.741067,
    lng: 109.629178,
    radius: 500,
    status: 'Aktif',
    alamat: 'Baru, Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Apotek Indra Medika merupakan fasilitas pelayanan kefarmasian yang menyediakan obat-obatan dan kebutuhan kesehatan masyarakat.'
  },
  {
    id: 4,
    name: 'Bidan Ety Kumorowati, AM.Keb',
    type: 'Bidan',
    lat: -7.740546,
    lng: 109.625062,
    radius: 700,
    status: 'Aktif',
    alamat: 'Jl. Sokka, Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Praktik Bidan Ety Kumorowati, AM.Keb menyediakan layanan kesehatan ibu dan anak, pemeriksaan kehamilan, persalinan, serta pelayanan kesehatan dasar.'
  },
  {
    id: 5,
    name: 'Apotek Bintang Farma',
    type: 'Apotek',
    lat: -7.739547,
    lng: 109.622178,
    radius: 500,
    status: 'Aktif',
    alamat: 'Baru, Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Apotek Bintang Farma merupakan fasilitas pelayanan kefarmasian yang mendukung akses masyarakat terhadap obat dan produk kesehatan.'
  }
];

// Alias agar aman jika ada kode lama yang masih memanggil tpsData.
const tpsData = fasilitasKesehatanData;
