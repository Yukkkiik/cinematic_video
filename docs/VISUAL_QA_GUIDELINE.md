# Visual QA Guideline

Prosedur & perintah: skill `render-quality-check`. Dokumen ini = kriteria lulus.

## Kriteria per scene
| Area | Lulus jika |
|---|---|
| Timing | Durasi scene & gerak kamera = nilai di MOTION_DESIGN_GUIDELINE (±1 frame) |
| Kontinuitas | Tidak ada lompatan posisi/opacity di batas `<Sequence>`; easing tanpa patahan |
| Clipping | Teks bidang fokus tidak terpotong tepi frame kecuali disengaja kamera |
| Tipografi | Font benar termuat (tidak fallback), ukuran & line-height sesuai token |
| Warna | Hex syntax token sesuai palette; tidak ada banding parah di gradient gelap |
| Keterbacaan | Baris fokus tajam; bloom/blur tidak menutupi glyph |
| Kursor & typewriter | Kursor solid (tidak berkedip), warna & ghost trail sesuai guideline; karakter muncul sesuai laju |
| Frame rusak | Tidak ada frame hitam/kosong/glitch tak disengaja |
| Determinisme | Still frame sama dirender dua kali = byte identik |

## Kriteria output
| Item | Target |
|---|---|
| Codec / pix_fmt | h264 / yuv420p |
| Resolusi, fps | Sesuai komposisi (diputuskan dari referensi) |
| Frame count | = `durationInFrames` |
| Isi | Tidak mengandung `references/` |

## Severity
blocker (tidak boleh dikirim) / major (harus diperbaiki sebelum final) / minor (catat).
