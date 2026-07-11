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
    desc: 'Layanan kesehatan masyarakat untuk pemantauan tumbuh kembang balita dan kegiatan kesehatan rutin.',
    pengurus: {
    ketua: 'Bu Purwati',
    bendahara: 'Bu Susiami',
    sekretaris: 'Bu Sawinah',
    anggota: [
      'Bu Estisetianingsih',
      'Bu Surmasih'
    ]
  }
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
    desc: 'Pelayanan kesehatan khusus lansia untuk pemantauan kondisi kesehatan dan pemeriksaan berkala.',
    pengurus: {
    ketua: 'Bu Purwati',
    bendahara: 'Bu Susiami',
    sekretaris: 'Bu Sawinah',
    anggota: [
      'Bu Estisetianingsih',
      'Bu Surmasih'
    ]
  }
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
    desc: 'Menyediakan kebutuhan obat, produk kesehatan, dan layanan kefarmasian bagi masyarakat.'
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
    desc: 'Pelayanan kesehatan ibu dan anak, termasuk pemeriksaan kehamilan dan pendampingan persalinan.'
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
    desc: 'Menyediakan obat dan kebutuhan kesehatan masyarakat dengan layanan kefarmasian.'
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
    desc: 'Tempat pelayanan kesehatan masyarakat untuk pemantauan balita dan lansia secara rutin.',
    pengurus: {
    ketua: 'Bu Sudarti',
    bendahara: 'Bu Ungayaroh',
    sekretaris: 'Bu Umi Kulasah',
    anggota: [
      'Bu Sartiyem',
      'Bu Sartiyem'
    ]
  }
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
    desc: 'Pusat pelayanan kesehatan desa untuk mendukung akses layanan kesehatan masyarakat.'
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
    desc: 'Menyediakan layanan pemeriksaan kesehatan umum dan konsultasi medis bagi masyarakat.'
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
    desc: 'Pelayanan kesehatan balita untuk pemantauan pertumbuhan dan kegiatan kesehatan anak.',
    pengurus: {
    ketua: 'Bu Rusminarti',
    bendahara: 'Bu Tolingatun Badriyah',
    sekretaris: 'Bu Siti Fatimah',
    anggota: [
      'Bu Nuryanti',
      'Bu Windra Septiriana'
    ]
  }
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
    desc: 'Pelayanan kesehatan lansia untuk pemeriksaan rutin dan pemantauan kesehatan.',
    pengurus: {
    ketua: 'Bu Rusminarti',
    bendahara: 'Bu Tolingatun Badriyah',
    sekretaris: 'Bu Siti Fatimah',
    anggota: [
      'Bu Nuryanti',
      'Bu Windra Septiriana'
    ]
  }
  },
  {
  id: 11,
  name: 'Posyandu RW 04 Siwi Lestari',
  type: 'Posyandu',
  lat: -7.740385,
  lng: 109.61997,
  radius: 500,
  status: 'Aktif',
  alamat: 'Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
  desc: 'Pelayanan kesehatan masyarakat untuk pemantauan kesehatan balita dan lansia serta kegiatan posyandu rutin.',
  pengurus: {
    ketua: 'Bu Surtina',
    bendahara: 'Bu Yunaini',
    sekretaris: 'Bu Lina Apriyanti',
    anggota: [
      'Bu Fitriliningtyas',
      'Bu Pujiastuti'
    ]
  }
},
{
  id: 12,
  name: 'Kantor Desa Klirong',
  type: 'PusatInformasiKesehatan',
  lat: -7.740147,
  lng: 109.62438,
  radius: 500,
  status: 'Aktif',
  alamat: 'Balai Desa Klirong, Kecamatan Klirong, Kabupaten Kebumen',
  desc: 'Pusat koordinasi dan informasi kegiatan kesehatan tingkat desa, termasuk pembinaan posyandu, Germas, Posbindu, penyuluhan kesehatan, dan kegiatan pemberian PMT.',
  pengurus: {
    koordinator: 'Bu Rusminarti'
}
}
];
// Alias agar aman jika ada kode lama yang masih memanggil tpsData
window.tpsData = window.fasilitasKesehatanData;