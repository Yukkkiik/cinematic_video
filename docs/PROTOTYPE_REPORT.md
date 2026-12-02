# Prototype Report — CinematicCodePrototype

Tanggal: 2026-12-01. Output: `out/cinematic-prototype.mp4`. Spesifikasi desain: `docs/PROTOTYPE_PLAN.md`. Laporan QA lengkap: `out/qa/QA_REPORT.md`.

## Alur kerja
1. motion-design-director -> `docs/PROTOTYPE_PLAN.md` (script, timeline frame, keyframe kamera, nilai optik, acceptance stills).
2. remotion-engineer -> implementasi + render + inspeksi still.
3. visual-qa-engineer -> decode 600 frame dari MP4, contact sheet, pengukuran piksel -> 4 major + 7 minor.
4. remotion-engineer -> QA round 1: semua 11 temuan diperbaiki, render ulang.
5. Main session -> verifikasi akhir (lint, ffprobe, frame dari MP4 dibandingkan dengan `out/frames/full_1.0.png`).

## Implementasi
| Area | File | Pendekatan |
|---|---|---|
| Registrasi | `src/compositions/CinematicCodePrototype.tsx`, `src/Root.tsx` | 1080x1920, 60 fps, 600 frame |
| Data | `src/scenes/prototype-data.ts`, `src/styles/tokens.ts` | Script, beat, keyframe kamera, palette sebagai data -> bisa dipakai ulang untuk 57 s |
| Scene | `src/scenes/CinematicCodePrototype.tsx` | `useCurrentFrame()` dibaca sekali, diteruskan ke bawah |
| Typing | `src/animations/typing.ts` | Karakter i muncul di frame `S + 6i + J[i mod 6]` (jitter deterministik) |
| Kamera | `src/camera/camera-rig.ts`, `CameraRig.tsx` | Fungsi murni frame -> pivot/anchor/scale/roll/yaw/pitch. `perspective: 2400px`, zoom = dolly `translateZ` (bukan scale), follow lag orde-1 τ=5 frame |
| Editor | `src/components/*` | CodeEditor, CodeLine (nomor baris + gutter), CodeText, Cursor, BracketBoxes, WarnBadge, EditorChrome, Terminal |
| Optik | `src/effects/*` | DOF per baris (blur seluruh layer), bloom 2 lapis aditif, refleksi flipped + mask, LCD grid gradient 5 px, vignette radial, ghost trail kursor |
| Font | `public/fonts/FiraMono-*.woff2` + `OFL.txt`, `@remotion/fonts@4.0.548` | Lokal, render bisa offline; ukuran 153.33 px -> advance tepat 92 px, posisi kursor = kolom × 92 |

Dependency baru: hanya `@remotion/fonts` (4.0.548, versi sama dengan `remotion`). Tidak ada GSAP/Three.js.

## Script (original)
```ts
export function create() {        // sudah ada, tidak diketik
  let idea = dream();              // + warn badge
  idea.paint("neon");
  return light(idea);
}
```

## Parameter animasi utama
| Parameter | Nilai |
|---|---|
| Kecepatan ketik | 10.56 char/s (19 char / 108 frame per baris) |
| Enter swoop | f138, f284, f432; 24 frame; `Easing.bezier(0.65,0,0.35,1)`; blur naik `inOut(quad)`, turun `inOut(cubic)`, puncak Enter+10 |
| Kamera close-up | line pitch 12.5% H, creep +1%/s; kursor di ~65% W; roll per beat +6/−8/−14/−6°, yaw 20°, pitch 10° |
| Pull-back | f466–569, `Easing.bezier(0.45,0,0.55,1)`, line pitch -> 5.5%, roll −3°, yaw/pitch 24/14° |
| Fade | in f0–29 `out(cubic)`; out f552–593 linear; hitam f594–599 |
| Band aktif | `#070F17`, tepi `#0E1A24` (terukur (6,13,21) vs referensi (5,11,18)) |
| Refleksi | 55%, blur 3 px, fade mask 120 px |
| Bloom | 12 px @30% + 28 px @35%, aditif |
| Kursor | solid, 22×150 px, glow `0 0 16px 4px core99, 0 0 44px 12px glow`, tanpa kedip |
| Chrome (tab/breadcrumb) | blur 5 px, latar #000 |
| Vignette | sudut −20%, hanya meredupkan area terang |

## Visual QA
Definition of Done:
| Item | Hasil | Bukti |
|---|---|---|
| Bisa dibuka di Studio | PASS | `npx remotion compositions` |
| 1080×1920 | PASS | ffprobe |
| 60 fps | PASS | ffprobe `60/1` |
| 10 s / 600 frame | PASS | ffprobe `duration=10.000000`, `nb_frames=600` |
| Typing | PASS | Tiap karakter muncul di frame sesuai formula (QA) |
| Camera tracking | PASS | Kursor di 69% W pada f072 |
| Enter transition | PASS | 3 swoop tanpa lompatan; kursor penuh terlihat selama swoop (fix M3) |
| Glow & refleksi | PASS | Terlihat di semua close-up |
| TypeScript | PASS | `npm run lint` exit 0 |
| MP4 | PASS | h264 yuv420p, 3.7 MB, render 54 s |
| Inspeksi visual | PASS | 600 frame MP4 didecode + contact sheet `out/qa/sheet_*.png` |
| Determinisme | PASS | still f265 dua kali, `cmp` identik |

Temuan QA round 1 (semua diperbaiki): band terlalu terang/teal, ghost streak lemah, kursor hilang ~12 frame per Enter, chrome terlalu blur, bloom lemah, refleksi lemah, glow kursor redup, lonjakan brightness setelah puncak swoop, nomor baris terpotong di outro, persegi terang di belakang tab, kamera diam f457–475.

## Masalah tersisa
1. **Bloom masih lebih lemah dari referensi** (spill +1 vs +15 di referensi pada baris merah). Belum diukur pada baris merah.
2. **Ghost streak mendahului kursor**: karena kursor kini ikut jalur band saat swoop, ghost tampak di depan kursor, bukan di belakang. Terbaca sebagai streak, tapi perlu dinilai sutradara.
3. **Warn badge** hampir tidak terbaca (sebagian besar di luar frame saat close-up).
4. **`MyComp` belum dihapus**: penghapusan `src/Composition.tsx` diblok permission classifier. Perlu konfirmasi user (1 baris di `Root.tsx` + hapus file).
5. Nilai yaw/pitch, pitch LCD grid, opacity ghost masih estimasi desain; belum diukur terhadap referensi.
6. Pull-out/push-in di tengah video, autocomplete, squiggle, selection box belum ada (di luar scope prototype, PROTOTYPE_PLAN §8).
7. Audio belum dianalisis maupun dipakai.

## Kesiapan full production (57 s)
Siap secara arsitektur: komponen, rig kamera, dan timeline berbasis data. Produksi 57 s = menambah baris script + beat + keyframe di data, plus 3 fitur yang belum ada (pull-out tengah video, autocomplete/squiggle, terminal yang hidup). Estimasi render 57 s @60 fps ≈ 5–6 menit (linear dari 54 s / 10 s).

Keputusan user sebelum lanjut: script penuh, durasi, musik, penilaian prototype (terutama bloom dan ghost streak), izin hapus `MyComp`.
