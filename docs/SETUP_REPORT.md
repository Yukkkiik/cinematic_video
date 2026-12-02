# Setup Report

Tanggal: 2026-12-01. Fase: environment saja; belum ada video dibuat.

## Yang dilakukan
1. Audit environment -> docs/ENVIRONMENT_AUDIT.md.
2. Riset docs resmi Remotion (skills, Claude Code plugin, create-video, browser ensure) dan Claude Code (sub-agents, hooks, skills, permissions).
3. Scaffold: `npx -y create-video@4.0.548 --yes --blank --skills .` (blank template + skill resmi + git init + commit awal).
4. Pangkas 6 skill tak relevan via `npx skills@1.7.0 remove`.
5. 4 subagents, 3 custom skills, CLAUDE.md, `.claude/settings.json` (hook + deny), `.gitignore` untuk `references/`.

## Plugin / MCP / Hooks
| Item | Keputusan | Alasan |
|---|---|---|
| Plugin `remotion@remotion` | Tidak dipasang | Duplikat skill lokal; skill lokal terkunci versinya di repo dan tidak butuh perubahan global. |
| Plugin lain | Tidak dipasang | Tidak ada kebutuhan. |
| MCP (browser, asset, dll.) | Tidak dipasang | Inspeksi visual = `npx remotion still` + Read gambar; preview = Studio. Built-in tools cukup. |
| Hook PostToolUse `check-ts.sh` | Dipasang | Prettier file yang diedit + `tsc --noEmit`; exit 2 mengirim error ke Claude. Tanpa render. |
| Deny rules | Dipasang | `Edit(references/**)`, `rm -rf`, `git push --force`, `git reset --hard`, `git clean`. Catatan docs: deny Bash bukan batas keamanan mutlak. |

## Validasi (semua dijalankan nyata)
| Cek | Hasil |
|---|---|
| `npm run lint` (eslint + tsc) | lulus |
| `npx remotion compositions` | `MyComp 30fps 1280x720 60 frames` |
| `npx remotion render MyComp` | MP4 h264 1280x720 30fps 60 frames (ffprobe) |
| `npx remotion still` x2, `cmp` | byte identik (deterministik) |
| Remotion Studio `--port=3123` | HTTP 200 setelah 2 s, build 214 ms |
| Ekstraksi frame `npx remotion ffmpeg -ss` | PNG terbentuk |
| Bundled FFmpeg filter | hanya `scale`; tile/select/fps/lavfi tidak ada |
| Hook: file TS valid / error TS / non-TS | exit 0 / exit 2 + pesan TS2322 / exit 0 |
| Deny `references/**` (acceptEdits, sesi headless) | Write ditolak; Write ke docs/ diizinkan |
| Sesi Claude baru: agents, skills, CLAUDE.md | 4 agents, 11 skills, nama project terbaca |

## Belum bisa / butuh user
1. **`references/reference.mp4` tidak ada** -> REFERENCE_ANALYSIS dan nilai konkret MOTION_DESIGN_GUIDELINE tertunda.
2. Opsional: `brew install ffmpeg` (global) untuk contact sheet + deteksi cut.
3. Komposisi `MyComp` dari template masih ada (kosong); diganti saat fase produksi.
4. Perubahan setup belum di-commit (hanya commit awal dari scaffold).

## Optional improvements (tidak dikerjakan)
- Plugin `remotion@remotion` bila ingin skill global lintas project.
- Skrip npm `qa:still` bila perintah still dipakai berulang.
