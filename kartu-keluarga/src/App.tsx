import React, { useState } from "react";
import type { Keluarga, Anggota } from "./types/types"; // Mengimpor tipe data Keluarga dan Anggota
 // Mengimpor tipe data Keluarga dan Anggota

const App: React.FC = () => {
  const [keluargaList, setKeluargaList] = useState<Keluarga[]>([
    {
      id: 1,
      nomorKK: "1234567890",
      kepalaKeluarga: "John Doe",
      alamat: "Jl. Merdeka 123, Jakarta",
      kodePos: "12345",
      kota: "Jakarta",
      provinsi: "DKI Jakarta",
      anggota: [
        { 
          nama: "Jane Doe", 
          hubungan: "Istri", 
          usia: 30, 
          jenisKelamin: "Perempuan", 
          pekerjaan: "Dokter", 
          nik: "1234567890123456", 
          ttl: "Jakarta, 1 Januari 1990", 
          agama: "Islam" 
        },
        { 
          nama: "Junior Doe", 
          hubungan: "Anak", 
          usia: 5, 
          jenisKelamin: "Laki-laki", 
          pekerjaan: "Pelajar", 
          nik: "1234567890123457", 
          ttl: "Jakarta, 5 Mei 2016", 
          agama: "Islam" 
        },
      ],
    },
  ]);

  const [anggotaBaru, setAnggotaBaru] = useState<Anggota>({
    nama: "",
    hubungan: "",
    usia: 0,
    jenisKelamin: "",
    pekerjaan: "",
    nik: "",
    ttl: "",
    agama: "",
  });

  const [keluargaBaru, setKeluargaBaru] = useState<Keluarga>({
    id: 0,
    nomorKK: "",
    kepalaKeluarga: "",
    alamat: "",
    kodePos: "",
    kota: "",
    provinsi: "",
    anggota: [],
  });

  // Menambah keluarga baru
  const tambahKeluarga = () => {
    setKeluargaList([
      ...keluargaList,
      { ...keluargaBaru, id: keluargaList.length + 1 },
    ]);
    setKeluargaBaru({
      id: 0,
      nomorKK: "",
      kepalaKeluarga: "",
      alamat: "",
      kodePos: "",
      kota: "",
      provinsi: "",
      anggota: [],
    });
  };

  // Menambah anggota ke keluarga yang sudah ada
  const tambahAnggota = (keluargaId: number) => {
    const keluargaTerupdate = keluargaList.map((keluarga) => {
      if (keluarga.id === keluargaId) {
        return { ...keluarga, anggota: [...keluarga.anggota, anggotaBaru] };
      }
      return keluarga;
    });
    setKeluargaList(keluargaTerupdate);
    setAnggotaBaru({
      nama: "",
      hubungan: "",
      usia: 0,
      jenisKelamin: "",
      pekerjaan: "",
      nik: "",
      ttl: "",
      agama: "",
    });
  };

  return (
    <div className="App">
      <h1>Manajemen Kartu Keluarga</h1>

      {/* Menambah keluarga baru */}
      <div className="form-container">
        <h2>Tambah Keluarga Baru</h2>
        <input
          type="text"
          placeholder="Nomor KK"
          value={keluargaBaru.nomorKK}
          onChange={(e) =>
            setKeluargaBaru({ ...keluargaBaru, nomorKK: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Kepala Keluarga"
          value={keluargaBaru.kepalaKeluarga}
          onChange={(e) =>
            setKeluargaBaru({ ...keluargaBaru, kepalaKeluarga: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Alamat"
          value={keluargaBaru.alamat}
          onChange={(e) =>
            setKeluargaBaru({ ...keluargaBaru, alamat: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Kode Pos"
          value={keluargaBaru.kodePos}
          onChange={(e) =>
            setKeluargaBaru({ ...keluargaBaru, kodePos: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Kota"
          value={keluargaBaru.kota}
          onChange={(e) =>
            setKeluargaBaru({ ...keluargaBaru, kota: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Provinsi"
          value={keluargaBaru.provinsi}
          onChange={(e) =>
            setKeluargaBaru({ ...keluargaBaru, provinsi: e.target.value })
          }
        />
        <button onClick={tambahKeluarga}>Tambah Keluarga</button>
      </div>

      {/* Menampilkan Keluarga */}
      {keluargaList.map((keluarga) => (
        <div key={keluarga.id} className="keluarga-container">
          <h2>{keluarga.kepalaKeluarga}</h2>
          <p>Alamat: {keluarga.alamat}</p>
          <p>Kode Pos: {keluarga.kodePos}</p>
          <p>Kota: {keluarga.kota}</p>
          <p>Provinsi: {keluarga.provinsi}</p>
          <ul>
            {keluarga.anggota.map((anggota, index) => (
              <li key={index}>
                {anggota.nama} ({anggota.hubungan}, {anggota.usia} tahun, {anggota.jenisKelamin}, {anggota.pekerjaan}, {anggota.nik}, {anggota.ttl}, {anggota.agama})
              </li>
            ))}
          </ul>

          {/* Menambah Anggota Baru */}
          <div className="form-container">
            <h3>Tambah Anggota Baru</h3>
            <input
              type="text"
              placeholder="Nama"
              value={anggotaBaru.nama}
              onChange={(e) => setAnggotaBaru({ ...anggotaBaru, nama: e.target.value })}
            />
            <input
              type="text"
              placeholder="Hubungan"
              value={anggotaBaru.hubungan}
              onChange={(e) => setAnggotaBaru({ ...anggotaBaru, hubungan: e.target.value })}
            />
            <input
              type="number"
              placeholder="Usia"
              value={anggotaBaru.usia}
              onChange={(e) => setAnggotaBaru({ ...anggotaBaru, usia: +e.target.value })}
            />
            <select
              value={anggotaBaru.jenisKelamin}
              onChange={(e) => setAnggotaBaru({ ...anggotaBaru, jenisKelamin: e.target.value })}
            >
              <option value="">Pilih Jenis Kelamin</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
            <input
              type="text"
              placeholder="Pekerjaan"
              value={anggotaBaru.pekerjaan}
              onChange={(e) => setAnggotaBaru({ ...anggotaBaru, pekerjaan: e.target.value })}
            />
            <input
              type="text"
              placeholder="NIK"
              value={anggotaBaru.nik}
              onChange={(e) => setAnggotaBaru({ ...anggotaBaru, nik: e.target.value })}
            />
            <input
              type="text"
              placeholder="Tempat Tanggal Lahir"
              value={anggotaBaru.ttl}
              onChange={(e) => setAnggotaBaru({ ...anggotaBaru, ttl: e.target.value })}
            />
            <input
              type="text"
              placeholder="Agama"
              value={anggotaBaru.agama}
              onChange={(e) => setAnggotaBaru({ ...anggotaBaru, agama: e.target.value })}
            />
            <button onClick={() => tambahAnggota(keluarga.id)}>Tambah Anggota</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default App;
