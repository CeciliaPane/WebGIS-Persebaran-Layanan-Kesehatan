// ===== DATA TITIK LAYANAN KESEHATAN DESA KLIRONG =====
// Format koordinat:
// lat = latitude
// lng = longitude
//
// Catatan:
// Data ini berasal dari daftar koordinat titik layanan yang kamu berikan.
// Dalam GeoJSON urutannya [longitude, latitude].
// Di file JS ini dipisah menjadi lat dan lng.

window.fasilitasKesehatanData = [
  {
    id: 1,
    name: 'Posyandu Siwi Peni',
    type: 'Posyandu',
    lat: -7.7428,
    lng: 109.619,
    radius: 500,
    status: 'Aktif',
    alamat: 'Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Posyandu Siwi Peni merupakan fasilitas pelayanan kesehatan berbasis masyarakat untuk pemantauan balita dan kegiatan kesehatan rutin'
  },
  {
    id: 2,
    name: 'Posyandu Lansia RW 02',
    type: 'Posyandu',
    lat: -7.73595,
    lng: 109.623414,
    radius: 500,
    status: 'Aktif',
    alamat: 'Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Posyandu Lansia RW 02 merupakan fasilitas pelayanan kesehatan berbasis masyarakat untuk pemantauan lansia dan kegiatan kesehatan rutin'
  },
  {
    id: 3,
    name: 'Apotek Indra Medika',
    type: 'Apotek',
    lat: -7.7428,
    lng: 109.6312,
    radius: 500,
    status: 'Aktif',
    alamat: 'Baru, Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Apotek Indra Medika merupakan fasilitas pelayanan kesehatan berbasis masyarakat untuk distribusi obat dan layanan kesehatan lainnya.'
  },
  {
    id: 4,
    name: 'Bidan Ety Kumorowati, AM.Keb',
    type: 'Bidan',
    lat: -7.7362,
    lng: 109.6312,
    radius: 500,
    status: 'Aktif',
    alamat: 'Jl. Sokka, Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Bidan Ety Kumorowati, AM.Keb merupakan fasilitas pelayanan kesehatan berbasis masyarakat untuk pelayanan kesehatan ibu dan anak.'
  },
  {
    id: 5,
    name: 'Apotek Bintang Farma',
    type: 'Apotek',
    lat: -7.7362,
    lng: 109.619,
    radius: 500,
    status: 'Aktif',
    alamat: 'Baru, Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Apotek Bintang Farma merupakan fasilitas pelayanan kesehatan berbasis masyarakat untuk distribusi obat dan layanan kesehatan lainnya.'
  },
  {
    id: 6,
    name: 'Posyandu RW O1',
    type: 'Posyandu',
    lat: -7.741113,
    lng: 109.625890,
    radius: 500,
    status: 'Aktif',
    alamat: 'Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Posyandu RW 01 merupakan fasilitas pelayanan kesehatan berbasis masyarakat untuk pemantauan kesehatan balita dan lansia.'
  },
  {
    id: 7,
    name: 'Pos Kesehatan Desa',
    type: 'PKD',
    lat: -7.73913,
    lng: 109.61860,
    radius: 500,
    status: 'Aktif',
    alamat: 'Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Pos Kesehatan Desa ini tempat pelayanan kesehatan seperti posyandu.'
  },
  {
    id: 8,
    name: 'Praktik Dokter Umum dr. Mei Rosyidah',
    type: 'Dokter Umum',
    lat: -7.73956,
    lng: 109.61962,
    radius: 500,
    status: 'Aktif',
    alamat: 'Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Titik layanan kesehatan berdasarkan data koordinat persebaran.'
  },
  {
    id: 9,
    name: 'Posyandu Balita RW 03',
    type: 'Posyandu',
    lat: -7.73888,
    lng: 109.62158,
    radius: 500,
    status: 'Aktif',
    alamat: 'Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Titik layanan kesehatan berdasarkan data koordinat persebaran.'
  },
  {
    id: 10,
    name: 'Posyandu Lansia RW 03',
    type: 'Posyandu',
    lat: -7.73779,
    lng: 109.62237,
    radius: 500,
    status: 'Aktif',
    alamat: 'Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
    desc: 'Titik layanan kesehatan berdasarkan data koordinat persebaran.'
  }
];

// Alias agar aman jika ada kode lama yang masih memanggil tpsData
window.tpsData = window.fasilitasKesehatanData;