# Skill Evaluation

Sumber diverifikasi: https://www.remotion.dev/docs/agents/skills, https://www.remotion.dev/docs/agents/claude-code-plugin, https://code.claude.com/docs/en/skills.
Skill Remotion resmi dipasang via `npx create-video --yes --blank --skills` (memanggil `skills@1.7.0 add remotion-dev/skills`), lokasi `.agents/skills/`, `.claude/skills` = symlink ke sana. Hash tercatat di `skills-lock.json`.

## Remotion resmi (remotion-dev/skills, v4.0.548)
| Skill | Keputusan | Alasan |
|---|---|---|
| remotion-best-practices | MUST HAVE | Router ke semua referensi Remotion; dipreload ke remotion-engineer. |
| remotion-markup | MUST HAVE | Animasi, timing, 3D, transitions, motion blur, light leaks, fonts, measuring text — inti video ini. |
| remotion-render | MUST HAVE | Export video/still. |
| remotion-studio | MUST HAVE | Preview. |
| remotion-docs | MUST HAVE | Cari dokumentasi resmi sebelum memakai API (anti-halusinasi). |
| remotion-create | OPTIONAL | Alur membuat komposisi baru; berguna saat fase produksi. |
| remotion-interactivity | OPTIONAL | Struktur markup agar layer/timing bisa diedit di Studio — membantu tuning kamera. |
| remotion-upgrade | OPTIONAL | Maintenance versi. |
| remotion-captions | NOT NEEDED (dihapus) | Tidak ada caption/subtitle. |
| remotion-maps | NOT NEEDED (dihapus) | Animasi peta, di luar scope. |
| remotion-saas | NOT NEEDED (dihapus) | Membangun app SaaS, di luar scope. |
| remotion-license | NOT NEEDED (dihapus) | Info lisensi; cukup baca docs sekali (gratis untuk tim ≤3). |
| remotion-elements | REJECTED (dihapus) | Memasang komponen siap pakai (title, background, chart) — bertentangan dengan aturan anti-template generik. |
| remotion-multimedia | NOT NEEDED (dihapus) | Mediabunny untuk proses media di browser; analisis referensi memakai ffprobe/ffmpeg. |

Penghapusan memakai CLI resmi: `npx skills@1.7.0 remove ... --yes`. Router `remotion-best-practices` tetap membawa salinan referensinya sendiri, jadi tidak ada fitur yang hilang.

## Custom project skills (`.agents/skills/`)
| Skill | Keputusan | Alasan / non-duplikasi |
|---|---|---|
| cinematic-style-guide | MUST HAVE | Identitas visual + aturan anti-generic. Remotion tidak punya pengetahuan estetika project ini. Nilai konkret di docs/MOTION_DESIGN_GUIDELINE.md (tidak diduplikasi). |
| reference-analysis | MUST HAVE | Prosedur ffprobe/ffmpeg yang sudah diuji terhadap bundled FFmpeg Remotion (yang tidak punya filter tile/select). Tidak ada skill Remotion yang mencakup analisis video referensi. |
| render-quality-check | MUST HAVE | Checklist QA + cek determinisme + verifikasi metadata. remotion-render hanya cara export, bukan QA. |

## Skill global yang sudah ada (tidak diubah)
| Skill | Keputusan | Alasan |
|---|---|---|
| frontend-design, ui-ux-pro-max | NOT NEEDED | Fokus UI web/landing page — arah visual yang dilarang. Tetap terpasang global; jangan dipakai di project ini. |
| superpowers (brainstorming, TDD, debugging) | OPTIONAL | Proses umum, tidak spesifik video. |
| skill-creator | OPTIONAL | Hanya jika custom skill perlu dievaluasi/diperbaiki. |

## Kandidat pihak ketiga
Tidak ada yang dipasang. Skill Remotion resmi + 3 custom skill sudah menutup semua kategori (Remotion, React/TS, motion, typography, rendering, QA). Skill pihak ketiga = risiko keamanan (berjalan dengan izin agent penuh) tanpa kemampuan tambahan yang terbukti.

## Plugin Remotion untuk Claude Code
REJECTED untuk saat ini: `remotion@remotion` membawa skill set yang sama (namespace `/remotion:*`). Memasang keduanya = duplikat. Skill lokal dipilih karena versinya terkunci di repo (`skills-lock.json`), tidak butuh perubahan global, dan berlaku untuk siapa pun yang clone repo.
