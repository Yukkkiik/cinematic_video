# Agent Architecture

Lokasi: `.claude/agents/*.md` (format frontmatter sesuai https://code.claude.com/docs/en/sub-agents). Main Claude = orchestrator.

| Agent | Tanggung jawab | Tools | Skill dipreload | Boleh edit |
|---|---|---|---|---|
| reference-analyst | Analisis referensi -> docs/REFERENCE_ANALYSIS.md | Read, Write, Bash, Glob, Grep | reference-analysis | docs/, out/frames/ |
| motion-design-director | Arah visual -> docs/MOTION_DESIGN_GUIDELINE.md; review konsistensi | Read, Write, Edit, Glob, Grep | cinematic-style-guide | docs/, skill style guide |
| remotion-engineer | Struktur komponen, implementasi frame-based, performa | Read, Write, Edit, Bash, Glob, Grep, Skill | remotion-best-practices | src/ |
| visual-qa-engineer | Render still/video, inspeksi frame, laporan | Read, Write, Bash, Glob, Grep | render-quality-check | out/qa/, laporan |

Batas "boleh edit" ditegakkan lewat prompt agent; hanya `references/**` yang dikunci keras lewat deny rule di `.claude/settings.json`.

## Alur
```
reference.mp4 -> reference-analyst -> REFERENCE_ANALYSIS.md
              -> motion-design-director -> MOTION_DESIGN_GUIDELINE.md
              -> remotion-engineer -> src/ (+ still sendiri)
              -> visual-qa-engineer -> temuan -> remotion-engineer (loop)
```
Berurutan karena tiap tahap bergantung pada output sebelumnya. Paralel hanya bila independen, mis. QA scene A sambil engineer mengerjakan scene B.

## Kenapa 4, bukan lebih
- Analyst vs Director dipisah: deskripsi objektif (apa yang ada di referensi) vs keputusan desain (apa yang kita buat). Menggabungkan keduanya membuat observasi tercampur opini.
- Engineer vs QA dipisah: QA tidak boleh menilai kode sendiri.
- Tidak ada agent "orchestrator", "copywriter", atau "sound designer": tidak ada kebutuhan nyata. Agent teams eksperimental tidak dipakai.
