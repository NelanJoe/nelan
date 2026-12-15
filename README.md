## Portfolio Nelan

Web portfolio ini menggunakan tech stack NextJs Pages Route.

## Konfigurasi

Untuk production, tetapkan `NEXT_PUBLIC_SITE_URL` ke URL utama situs (contoh:
`https://portfolio.example.com`). URL Netlify (`URL`) dan Vercel
(`VERCEL_PROJECT_PRODUCTION_URL` atau `VERCEL_URL`) digunakan otomatis jika
variabel tersebut tidak diisi. Development lokal menggunakan
`http://localhost:3000`.

## CI/CD

GitHub Actions menjalankan lint, test, dan production build pada setiap pull
request dan push ke `main`. Push yang berhasil ke `main` akan menjalankan
production deploy ke Netlify; deploy juga dapat dijalankan manual dari tab
Actions pada branch `main`.

Tambahkan konfigurasi berikut di **Settings → Secrets and variables → Actions**
untuk mengaktifkan deploy:

- Secret `NETLIFY_AUTH_TOKEN`: personal access token Netlify.
- Secret `NETLIFY_SITE_ID`: Site ID dari pengaturan situs Netlify.
- Variable `NEXT_PUBLIC_SITE_URL`: URL publik utama situs, misalnya
  `https://portfolio.example.com`.

## Git hooks

Lefthook menjalankan ESLint untuk file JavaScript/TypeScript yang di-stage saat
`pre-commit`, dan test suite saat `pre-push`. Hook dipasang otomatis ketika
dependensi di-install dengan `pnpm`; jalankan `pnpm exec lefthook install`
untuk memasangnya kembali secara manual.
