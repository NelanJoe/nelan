## Portfolio Nelan

Web portfolio ini menggunakan tech stack NextJs Pages Route.

## Konfigurasi

Untuk production, tetapkan `NEXT_PUBLIC_SITE_URL` ke URL utama situs (contoh:
`https://portfolio.example.com`). URL Netlify (`URL`) dan Vercel
(`VERCEL_PROJECT_PRODUCTION_URL` atau `VERCEL_URL`) digunakan otomatis jika
variabel tersebut tidak diisi. Development lokal menggunakan
`http://localhost:3000`.

## Git hooks

Lefthook menjalankan ESLint untuk file JavaScript/TypeScript yang di-stage saat
`pre-commit`, dan test suite saat `pre-push`. Hook dipasang otomatis ketika
dependensi di-install dengan `pnpm`; jalankan `pnpm exec lefthook install`
untuk memasangnya kembali secara manual.
