# Tugas Algoritma — Kumpulan Konsep Dasar Algoritma

Kumpulan tugas algoritma **CLI interaktif** berbasis Node.js: pilih tugas dari menu panah ↑↓, masukkan nilai, dan lihat hasilnya di dalam kotak rapi.

## Tugas yang tersedia

1. **Konversi Durasi Waktu** — detik → hari, jam, menit, detik
2. **Konversi Lama Proyek** — x hari → tahun, bulan, hari (asumsi: 1 tahun = 365 hari, 1 bulan = 30 hari)
3. **Menghitung Jarak Dua Tanggal** — dua tanggal (dd:mm:yy) → selisih dalam tahun, bulan, hari
4. **Pertukaran Nilai Tripel** — (x, y, z) → (y, z, x)
5. **Menentukan Pecahan Uang** — jumlah uang → pecahan Rp1000, 500, 100, 50, 25
6. **Konversi Jarak Semut** — cm → kilometer, meter, sentimeter
7. **Konversi Panjang Benda** — meter → inchi, kaki (feet), yard
8. **Menghitung Berat Badan Ideal** — tinggi badan → berat badan ideal

## Cara pakai

### Jalankan langsung dari GitHub (tanpa install manual)

Pastikan **Node.js** (≥ v14) dan **git** terpasang, lalu:

```bash
npx github:hayyzanzz/tugas-algoritma
```

Windows: ketik perintah yang sama di **Windows Terminal / PowerShell / Command Prompt** — bekerja sama.

### Install manual (clone)

```bash
git clone https://github.com/hayyzanzz/tugas-algoritma.git
cd tugas-algoritma
npm install
node kasusalgoritma.js
```

## Teknologi

Node.js, [`prompts`](https://github.com/terkelg/prompts) (menu), [`prompt-sync`](https://github.com/enquirer/prompt-sync) (pertanyaan), [`chalk`](https://github.com/chalk/chalk) (warna), [`boxen`](https://github.com/sindresorhus/boxen) (kotak), [`figlet`](https://github.com/patorjk/figlet.js) + [`gradient-string`](https://github.com/bokub/gradient-string) (banner).

## Alur

```
npx github:hayyzanzz/tugas-algoritma  →  banner ALGORITMA  →  pilih tugas  →  masukkan nilai  →  kotak HASIL
```

## License

MIT