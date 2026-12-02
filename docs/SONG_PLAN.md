# Song Plan — CinematicCodeSong (45 s)

Basis: prototype `CinematicCodePrototype` (visual sudah disetujui user) + `docs/AUDIO_SYNC.md`.
Naskah: lirik asli dari user; teks diisi user sendiri dan tidak disimpan oleh Claude. Timing hanya bergantung pada jumlah karakter tiap baris.

## Komposisi
| Item | Nilai |
|---|---|
| ID | `CinematicCodeSong` |
| Ukuran / fps | 1080×1920, 60 fps |
| Durasi | 2700 frame (45.0 s) |
| Audio | `public/audio/song.mp3` (salinan lokal dari `audio/…`, git-ignored), mulai di 132.74 s lagu = frame lagu 7964 |
| Output | `out/cinematic-song.mp4` |

## Aturan timing
- `typeStart` = waktu vokal (lagu) − 132.74 s, × 60, dibulatkan.
- Enter swoop 24 frame **berakhir** di `typeStart` baris berikutnya (swoop = `typeStart − 24 … typeStart`).
- Ketik selesai paling lambat 8 frame sebelum swoop berikutnya mulai. Kecepatan = panjang / waktu tersedia, batas 8–15 char/s; jitter deterministik seperti prototype.
- Semua baris ≤ 28 karakter (1 bar = 2.5 s per baris).

## Naskah & timeline
Baris 0 sudah ada (tidak diketik): `export function confess() {`

Teks = lirik asli dari user (LRC). Teks **tidak** disimpan di repo (lihat `AUDIO_SYNC.md`); user mengisi sendiri. Data timing ada di `src/scenes/song-data.ts`.

| # | Bagian | Vokal (lagu) | typeStart | Bar.beat | Char | Step (f/char) | Ketik selesai | Enter (swoop mulai) |
|---|---|---|---|---|---|---|---|---|
| 1 | verse | 2:13.10 | 19 | 1.1.5 | 27 | 7.5 | 222 | 295 |
| 2 | verse | 2:18.09 | 319 | 3.1.5 | 27 | 7 | 508 | 520 |
| 3 | verse | 2:21.84 | 544 | 4.3.5 | 27 | 7.5 | 747 | 820 |
| 4 | verse | 2:26.80 | 844 | 6.3.5 | 37 | 7.5 | 1122 | 1476 |
| — | break | 2:34.41–2:37.78 | — | — | — | — | — | — |
| 5 | verse 2 | 2:37.78 | 1500 | 11.1 | 36 | 7.5 | 1770 | 1795 |
| 6 | verse 2 | 2:43.05 | 1819 | 13.1.5 | 36 | 7.5 | 2089 | 2114 |
| 7 | verse 2 | 2:48.34 | 2138 | 15.2 | 25 | 7.5 | 2326 | 2376 |
| 8 | hook | 2:52.63 | 2400 | 17.1 | 41 | 6 | 2646 | — |

`Bar.beat` = bar.beat; 1.1.5 = bar 1, beat 1.5. typeStart = (waktu lagu − 132.74) × 60, di-snap ke 1/2 beat (18.75 frame). Enter = typeStart baris berikutnya − 24.

Breath (break): `from` 1140, `wide` 1230, `holdUntil` 1380, `back` 1476 (= Enter baris 4, swoop menyambung). Break hening klip 21.96–24.16 s = frame 1318–1450. Nilai breath adalah usulan, disetel di still.

Yang di luar potongan: baris ke-2 "Looking back..." (2:56.14, frame ~2604) hanya 1.6 s sebelum akhir klip dan tidak diketik. Untuk memuatnya, potongan harus diperpanjang.

Catatan:
- Jarak antar baris 4–8 s, bukan 1 baris per bar seperti rencana lama.
- Baris 4–8 berisi 36–41 karakter, melebihi batas lama 28. Cek terpotong di 1080×1920 atau pecah jadi 2 baris kode.
- Baris 8 selesai diketik di frame 2646, tersisa 54 frame untuk outro `}` + fade. Rapat; jika perlu, naikkan ke 12 c/s (step 5).
- Margin ketik-ke-Enter baris 2 = 12 frame, baris 5 dan 6 = 25 frame. Semua ≥ 8.
- LRC memuat timestamp tak berurutan (`02:58.65`, `03:22.46`); dianggap baris kosong penutup.

## Arah visual per bagian
| Bagian | Kamera | Optik |
|---|---|---|
| Verse (1–8) | Sama seperti prototype: close-up, roll bergantian per beat (rentang −17…+7°), creep zoom pelan | Nilai prototype |
| Breath | Pull-out ke line pitch ~5.5% H (semua baris 0–8 terbaca), roll → ~−3°, lalu push-in kembali ke close-up tepat di frame 1492 | DOF dikurangi saat lebar (seperti outro prototype) |
| Chorus (9–15) | Roll lebih besar (variasi hingga ±17°), swoop lebih tegas (darkening & blur puncak sedikit lebih kuat, mis. ×1.2) | Bloom chorus sedikit naik; warna kursor per baris tetap berganti |
| Hook | Setiap `return heart.source;` warna kursor & glow sama (motif berulang) | |
| Outro | Pull-back + fade seperti prototype | |

## Tidak berubah
Komposisi `CinematicCodePrototype` tetap ada dan tetap dirender sama.

## Implementasi (src/scenes/song-script.ts)
- Teks diisi user di `LYRICS` (src/scenes/song-script.ts): tiap baris = potongan lirik (1–4) yang otomatis jadi nama camelCase dalam kode (mis. "my confession" → `myConfession`), bentuk kode menurut jumlah potongan, baris hook diawali `return`. Warna, auto-close kurung, `step` ketik (`typingStep()` di song-data.ts, 8–15 c/s), `planeWidth` dan zoom wide dihitung otomatis; `throw` dengan pesan jelas jika baris terlalu panjang. Kolom Char/Step di tabel di atas hanya contoh awal.
- Baris `}` (indeks 9) diketik di 2646 tanpa beat; outro mulai 2650, fade 2668-2693, hitam 2693-2699 (7 frame).
- Breath: pose lebar line pitch 3.1% H (bukan 5.5%): baris 39 kolom (lebar ~3860 doc px) tidak muat di 1080 px pada 5.5%. Yaw 4, pitch 12, roll -3. DOF saat breath dikurangi 85% (outro 40%).
- `planeWidth` 5600 (default 4400 terlalu pendek untuk baris 43 kolom).

