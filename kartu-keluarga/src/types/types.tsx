export interface Anggota {
  nama: string;
  hubungan: string; // Hubungan dengan kepala keluarga (misalnya "Istri", "Anak")
  usia: number;
  jenisKelamin: string; // Jenis kelamin: "Laki-laki", "Perempuan"
  pekerjaan: string; // Pekerjaan anggota keluarga
  nik: string; // Nomor Induk Kependudukan
  ttl: string; // Tempat Tanggal Lahir (misalnya "Jakarta, 1 Januari 1990")
  agama: string; // Agama anggota keluarga
}

export interface Keluarga {
  id: number;
  nomorKK: string; // Nomor Kartu Keluarga (KK)
  kepalaKeluarga: string;
  alamat: string;
  kodePos: string; // Kode Pos
  kota: string; // Kota tempat tinggal
  provinsi: string; // Provinsi tempat tinggal
  anggota: Anggota[];
}
