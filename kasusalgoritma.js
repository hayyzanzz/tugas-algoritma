#!/usr/bin/env node
const prompt = require('prompt-sync')({ sigint: true })
const prompts = require('prompts')
const chalk = require('chalk')
const boxen = require('boxen')
const figlet = require('figlet')
const gradient = require('gradient-string')

function kotak(judul, teks, warna = '#22d3ee') {
    const isi = String(teks).split('\n')
    const konten = Math.max(...isi.map(l => l.length), judul.length)
    const w = konten + 4
    const tengah = t => {
        const sisi = w - t.length - 2
        const kiri = Math.floor(sisi / 2)
        return chalk.hex(warna)('╔' + '═'.repeat(kiri) + t + '═'.repeat(sisi - kiri) + '╗')
    }
    console.log(tengah(judul))
    for (const line of isi) {
        console.log(chalk.hex(warna)('║') + ' ' + chalk.white(line.padEnd(konten)) + ' ' + chalk.hex(warna)('║'))
    }
    console.log(chalk.hex(warna)('╚' + '═'.repeat(w - 2) + '╝'))
}

function tanyaY(teks) {
    console.log()
    kotak(' KONFIRMASI ', teks + '\n(jawab: y atau n)', '#a78bfa')
    return prompt(chalk.hex('#a78bfa')('  ▶ '))
}

function tanyaN(teks) {
    console.log()
    kotak(' INPUT ', teks, '#22d3ee')
    return prompt(chalk.hex('#22d3ee')('  ▶ '))
}

const banner = figlet.textSync('ALGORITMA', { font: 'ANSI Shadow' })
const bannerContent = gradient(['#22d3ee', '#a78bfa']).multiline(banner)
console.log()
console.log(boxen(bannerContent, {
    padding: { left: 2, right: 2, top: 0, bottom: 0 },
    borderStyle: 'double',
    borderColor: '#22d3ee',
    title: ' TUGAS ALGORITMA ',
    titleAlignment: 'center'
}))
console.log(chalk.dim('              Kumpulan Tugas Konsep Dasar Algoritma'))
console.log(chalk.dim('  Pilih nomor tugas dari menu di bawah'))
console.log()

function konversiDurasiWaktu() {
    let tanya = Number(tanyaN("Masukan Nilai: "))
  
    let hari = Math.floor(tanya / 86400)
    let sisa = tanya % 86400
    let jam = Math.floor(sisa / 3600)
    sisa = sisa % 3600
    let menit = Math.floor(sisa / 60)
    sisa = sisa % 60
    let detik = sisa

    kotak("HASIL KONVERSI",
    `Hari: ${hari}\nJam: ${jam}\nMenit: ${menit}\nDetik: ${detik}`, 
    '#0f8566')
}

function lamaproyek() {
    let totalHari = Number(tanyaN("Masukkan total hari proyek: "))
    
    let tahun = Math.floor(totalHari / 365)
    let sisa = totalHari % 365
    
    let bulan = Math.floor(sisa / 30)
    sisa = sisa % 30
    
    let hari = sisa

    kotak("HASIL KONVERSI", 
        `Tahun: ${tahun}\nBulan: ${bulan}\nHari: ${hari}`, 
        '#22d3ee')
}

function jarakDuaTanggal() {
    console.log()
    kotak(' INPUT ', 'Masukkan tanggal pertama (dd:mm:yy)', '#22d3ee')
    let tgl1 = prompt(chalk.hex('#22d3ee')('  ▶ '))

    console.log()
    kotak(' INPUT ', 'Masukkan tanggal kedua (dd:mm:yy)', '#22d3ee')
    let tgl2 = prompt(chalk.hex('#22d3ee')('  ▶ '))

    let [d1, m1, y1] = tgl1.split(':').map(Number)
    let [d2, m2, y2] = tgl2.split(':').map(Number)

    let total1 = y1 * 365 + m1 * 30 + d1
    let total2 = y2 * 365 + m2 * 30 + d2

    let selisih = Math.abs(total1 - total2)

    let tahun = Math.floor(selisih / 365)
    let sisa = selisih % 365
    let bulan = Math.floor(sisa / 30)
    sisa = sisa % 30
    let hari = sisa

    kotak("SELISIH TANGGAL",
        `Tahun: ${tahun}\nBulan: ${bulan}\nHari: ${hari}`,
        '#22d3ee')
}

function pertukaranNilaiTripel() {
    let x = Number(tanyaN("Masukkan nilai x: "))
    let y = Number(tanyaN("Masukkan nilai y: "))
    let z = Number(tanyaN("Masukkan nilai z: "))

    kotak("PERTUKARAN NILAI",
        `Sebelum: (${x}, ${y}, ${z})\nSesudah: (${y}, ${z}, ${x})`,
        '#22d3ee')
}

function pecahanUang() {
    let jumlah = Number(tanyaN("Masukkan jumlah uang (Rp): "))

    let pecahan = [1000, 500, 100, 50, 25]
    let hasil = []
    let sisa = jumlah

    for (let p of pecahan) {
        let jumlahPecahan = Math.floor(sisa / p)
        sisa = sisa % p
        if (jumlahPecahan > 0) {
            hasil.push(`${jumlahPecahan} buah pecahan Rp${p}`)
        }
    }

    kotak("PECAHAN UANG",
        `Total: Rp${jumlah}\n${hasil.join('\n')}\nSisa: Rp${sisa}`,
        '#22d3ee')
}

function konversiJarakSemut() {
    let cm = Number(tanyaN("Masukkan jarak dalam cm: "))

    let km = Math.floor(cm / 100000)
    let sisa = cm % 100000

    let m = Math.floor(sisa / 100)
    sisa = sisa % 100

    let cmSisa = sisa

    kotak("HASIL KONVERSI JARAK",
        `Kilometer: ${km}\nMeter: ${m}\nSentimeter: ${cmSisa}`,
        '#22d3ee')
}

function konversiPanjangBenda() {
    let meter = Number(tanyaN("Masukkan panjang dalam meter: "))

    let inchi = meter / 0.0254
    let kaki = meter / 0.3048
    let yard = meter / 0.9144

    kotak("HASIL KONVERSI PANJANG",
        `Inch: ${inchi.toFixed(2)}\nKaki: ${kaki.toFixed(2)}\nYard: ${yard.toFixed(2)}`,
        '#22d3ee')
}

function beratBadanIdeal() {
    let tinggi = Number(tanyaN("Masukkan tinggi badan (cm): "))

    let ideal = (tinggi - 100) * 0.9

    kotak("BERAT BADAN IDEAL",
        `Tinggi badan: ${tinggi} cm\nBerat badan ideal: ${ideal.toFixed(1)} kg`,
        '#22d3ee')
}




function cekGanjilGenap() {
    let angka = Number(tanyaN("Masukkan angka: "))

    let hasil = angka % 2 === 0 ? "Genap" : "Ganjil"

    kotak("CEK GANJIL GENAP",
        `Angka: ${angka}\nHasil: ${hasil}`,
        '#22d3ee')
}

function nilaiTerbesarDuaInput() {
    let a = Number(tanyaN("Masukkan nilai a: "))
    let b = Number(tanyaN("Masukkan nilai b: "))

    let terbesar = a > b ? a : b

    kotak("NILAI TERBESAR",
        `Nilai a: ${a}\nNilai b: ${b}\nTerbesar: ${terbesar}`,
        '#22d3ee')
}

function cekKelipatan10() {
    let angka = Number(tanyaN("Masukkan angka: "))

    let hasil = angka % 10 === 0 ? "Kelipatan 10" : "Bukan Kelipatan 10"

    kotak("CEK KELIPATAN 10",
        `Angka: ${angka}\nHasil: ${hasil}`,
        '#22d3ee')
}

function statusZat() {
    let suhu = Number(tanyaN("Masukkan suhu (derajat Celcius): "))

    let status
    if (suhu <= 0) {
        status = "Padat"
    } else if (suhu >= 100) {
        status = "Gas"
    } else {
        status = "Cair"
    }

    kotak("STATUS ZAT",
        `Suhu: ${suhu} °C\nStatus: ${status}`,
        '#22d3ee')
}

function predikatNilai() {
    let nilai = Number(tanyaN("Masukkan nilai (0-100): "))

    let predikat
    if (nilai < 0 || nilai > 100) {
        predikat = "out of range"
    } else if (nilai >= 90) {
        predikat = "A"
    } else if (nilai >= 80) {
        predikat = "B"
    } else if (nilai >= 75) {
        predikat = "C"
    } else if (nilai >= 60) {
        predikat = "D"
    } else {
        predikat = "E"
    }

    kotak("PREDIKAT NILAI",
        `Nilai: ${nilai}\nPredikat: ${predikat}`,
        '#22d3ee')
}

async function main() {

    while (true) {
        console.log(chalk.hex('#22d3ee')('╔' + '═'.repeat(19) + ' PILIH TUGAS ' + '═'.repeat(19) + '╗'))
        console.log(chalk.hex('#22d3ee')('║') + chalk.white('  Gunakan panah ↑↓ lalu tekan Enter'.padEnd(52)) + chalk.hex('#22d3ee')('║'))
        console.log(chalk.hex('#22d3ee')('╚' + '═'.repeat(52) + '╝'))

        const jawaban = await prompts({
            type: 'select',
            name: 'pilihan',
            message: chalk.cyan('Pilih tugas algoritma:'),
            pageSize: 10,
            loop: true,
            choices: [
                { title: chalk.dim('──────────── TUGAS ────────────'), value: 0, disabled: true },
                { title: '  1.  Konversi Durasi Waktu', value: 1 },
                { title: '  2.  Konversi Lama Proyek', value: 2 },
                { title: '  3.  Menghitung Jarak Dua Tanggal', value: 3 },
                { title: '  4.  Pertukaran Nilai Tripel', value: 4 },
                { title: '  5.  Menentukan Pecahan Uang', value: 5 },
                { title: '  6.  Konversi Jarak Semut', value: 6 },
                { title: '  7.  Konversi Panjang Benda', value: 7 },
                { title: '  8.  Menghitung Berat Badan Ideal', value: 8 },
                { title: '  9.  Cek Ganjil Genap', value: 9 },
                { title: ' 10.  Nilai Terbesar Dua Input', value: 10 },
                { title: ' 11.  Cek Kelipatan 10', value: 11 },
                { title: ' 12.  Status Zat', value: 12 },
                { title: ' 13.  Predikat Nilai', value: 13 },
                { title: chalk.dim('──────────── KELUAR ────────────'), value: 0, disabled: true },
                { title: '  0.  Keluar', value: 0 }
            ]
        })

        console.log(chalk.hex('#22d3ee')('╚' + '═'.repeat(52) + '╝'))

        if (jawaban.pilihan === undefined || jawaban.pilihan === 0) {
            console.log(boxen(chalk.yellow('Sampai jumpa!'), {
                padding: 1,
                borderStyle: 'double',
                borderColor: 'yellow',
                title: ' KELUAR ',
                titleAlignment: 'center'
            }))
            return
        }

        switch (jawaban.pilihan) {
            case 1:
                konversiDurasiWaktu()
                break
            case 2:
                lamaproyek()
                break
            case 3:
                jarakDuaTanggal()
                break
            case 4:
                pertukaranNilaiTripel()
                break
            case 5:
                pecahanUang()
                break
            case 6:
                konversiJarakSemut()
                break
            case 7:
                konversiPanjangBenda()
                break
            case 8:
                beratBadanIdeal()
                break
            case 9:
                cekGanjilGenap()
                break
            case 10:
                nilaiTerbesarDuaInput()
                break
            case 11:
                cekKelipatan10()
                break
            case 12:
                statusZat()
                break
            case 13:
                predikatNilai()
                break
            default:
                console.log(boxen('Pilihan tidak valid', {
                    padding: 1,
                    borderStyle: 'double',
                    borderColor: 'red',
                    title: ' ERROR ',
                    titleAlignment: 'center'
                }))
        }

        console.log()
        const kembali = tanyaY('Kembali ke menu utama? (y/n)')
        if (kembali.toLowerCase() !== 'y') {
            console.log(boxen(chalk.yellow('Sampai jumpa!'), {
                padding: 1,
                borderStyle: 'double',
                borderColor: 'yellow',
                title: ' KELUAR ',
                titleAlignment: 'center'
            }))
            break
        }
    }
}

main()
