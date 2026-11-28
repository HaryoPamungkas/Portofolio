# Template Portofolio (Next.js)

Next.js 15 (App Router) + TypeScript. Tanpa framework CSS.

## Menjalankan
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Mengubah isi
- **Semua teks** (nama, tentang, skills, proyek, pengalaman, kontak): `src/data/site.ts`
- **Foto profil / CV**: taruh file di folder `public/`, lalu isi `avatar` dan `cvUrl` di `site.ts`
- **Warna**: variabel di bagian atas `src/app/globals.css`
- **Tambah/hapus bagian**: `src/app/page.tsx`

## Deploy
Push ke GitHub, lalu impor repo di Vercel.
