# Audio Sync

Sumber: `audio/Backstreet Boys - Shape of My Heart (Lyrics).mp3` (230.27 s, MP3 44.1 kHz stereo, 192 kb/s). Audio disediakan user. Lirik **tidak** disimpan di repo oleh Claude; user mengisi teks sendiri di slot data.

## Metode
- Decode: `npx remotion ffmpeg -i <mp3> -ac 1 -ar 11025 -c:a pcm_s16le song.wav` (bundled ffmpeg tidak punya muxer `s16le`, WAV bisa).
- Analisis: skrip numpy di scratchpad (bukan bagian project). Tempo = autokorelasi spectral flux; struktur = energi band 250–3500 Hz per 0.25 s.
- Keterbatasan: energi campuran (vokal + instrumen). Tidak bisa memisahkan vokal, jadi **awal tiap baris harus dari telinga user**. Grid beat ±0.1–0.2 s (drift dari estimasi tempo).

## Tempo
| Nilai | Estimasi |
|---|---|
| BPM | 95.96 |
| 1 beat | 0.625 s = 37.5 frame @60 fps |
| 1 bar (4 beat) | 2.501 s = 150 frame |
| Downbeat acuan | 135.24 s (lagu) |

## Potongan final: 2:12.74–2:57.76 (132.74–177.76 s)
Dipilih user, dipotong pas bar: 18 bar × 2.501 s = 45.02 s. Komposisi: **2700 frame @60 fps (45.0 s)**; sisa 0.02 s diabaikan.
Audio di Remotion: `<Audio>` dengan `startFrom` = round(132.74 × 60) = 7964 frame.

Struktur terukur:
| Lagu (s) | Klip (s) | Bagian |
|---|---|---|
| 132.74–154.7 | 0.00–21.96 | Bagian lebih tipis, ritmis, dip energi tiap bar |
| 154.7–156.9 | 21.96–24.16 | **Break**: hampir hening |
| 156.9–177.76 | 24.16–45.0 | Chorus akhir penuh, energi tinggi |

## Grid bar (downbeat)
| Bar | Lagu (s) | Klip (s) | Frame klip @60 |
|---|---|---|---|
| 1 | 132.74 | 0.00 | 0 |
| 2 | 135.24 | 2.50 | 150 |
| 3 | 137.74 | 5.00 | 300 |
| 4 | 140.24 | 7.50 | 450 |
| 5 | 142.74 | 10.00 | 600 |
| 6 | 145.25 | 12.50 | 750 |
| 7 | 147.75 | 15.01 | 900 |
| 8 | 150.25 | 17.51 | 1050 |
| 9 | 152.75 | 20.01 | 1200 |
| 10 | 155.25 | 22.51 | 1351 | break
| 11 | 157.75 | 25.01 | 1501 |
| 12 | 160.25 | 27.51 | 1651 |
| 13 | 162.75 | 30.01 | 1801 |
| 14 | 165.25 | 32.51 | 1951 |
| 15 | 167.75 | 35.01 | 2101 |
| 16 | 170.25 | 37.52 | 2251 |
| 17 | 172.76 | 40.02 | 2401 |
| 18 | 175.26 | 42.52 | 2551 |

## Aturan sinkronisasi
- 1 baris lirik = 1 baris kode, mis. `heart.confess("<slot>")`.
- Ketikan mulai di awal vokal baris (dari user), di-snap ke 1/2 beat terdekat.
- Enter swoop (24 frame) berakhir tepat di awal vokal baris berikutnya.
- Kecepatan ketik = panjang teks / durasi nyanyi baris, dibatasi 8–15 char/s. Lebih dari 15: baris dipecah.
- Break 21.96–24.16 s (klip): kamera pull-out/push-in, tanpa ketikan.
- Chorus 24.16 s+ (klip): roll kamera lebih besar, swoop lebih tegas (mengikuti energi).

## Slot lirik (diisi setelah user memberi waktu mulai)
| Slot | Mulai vokal (lagu, mm:ss.s) | Teks | Char/s |
|---|---|---|---|
| 1–13 | menunggu input user | diisi user di `src/scenes/*-data.ts` | dihitung |
