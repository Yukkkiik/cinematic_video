# Tech Stack

| Layer | Pilihan | Versi | Alasan |
|---|---|---|---|
| Video framework | Remotion (blank template) | 4.0.548 | Framework utama; animasi deterministik berbasis frame, render via Chrome Headless Shell. |
| UI | React + react-dom | 19.3.1 | Bawaan template. |
| Bahasa | TypeScript (strict) | 5.9.3 | Bawaan template; dicek otomatis oleh hook. |
| Styling | CSS inline + CSS 3D transforms | - | Cukup untuk perspektif, push-in, pan, blur, glow. Tanpa Tailwind (default template sejak 4.0.534). |
| Bundler | Rspack (`Config.setRspack(true)`) | bawaan | Dari template. |
| Lint/format | ESLint (`@remotion/eslint-config-flat`), Prettier | 10.15.0 / 3.8.1 | Dari template. |
| Media tools | `npx remotion ffmpeg`, `npx remotion ffprobe` | FFmpeg n7.1 | Bundled, tanpa instalasi global. Terbatas: tanpa filter tile/select/fps. |
| Font | `@remotion/fonts` + file lokal `public/fonts/FiraMono-{Regular,Medium}.woff2` (mozilla/Fira 3.135, lisensi `public/fonts/OFL.txt`) | 4.0.548 (exact, = `remotion`) | `loadFont()` memanggil delayRender sampai font termuat, jadi tidak ada glyph fallback. File lokal dipilih (QA round 1) agar render deterministik dan offline; menggantikan `@remotion/google-fonts` yang butuh jaringan. Fira Mono = SIL OFL 1.1. |
| Package manager | npm | 11.6.2 | Sudah terpasang; lockfile `package-lock.json`. |

## Tidak dipakai (dan syaratnya)
| Library | Status | Syarat untuk menambah |
|---|---|---|
| GSAP | Tidak dipasang | Timeline kompleks yang terbukti tidak efisien dengan `interpolate`/`spring`/`<Sequence>`. |
| Three.js / @remotion/three | Tidak dipasang | Efek 3D yang terbukti tidak bisa dicapai CSS 3D (mis. refleksi geometri nyata). |
| @remotion/transitions, @remotion/motion-blur | Tidak dipasang | Pasang saat scene pertama benar-benar membutuhkannya, versi harus sama persis dengan `remotion` (4.0.548). |

Setiap penambahan dependency: catat baris di tabel atas + alasan.
