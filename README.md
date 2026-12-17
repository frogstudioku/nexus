# Nexus — Spatial Chat

## Pasang Firebase
1. console.firebase.google.com → Add project → tambahkan aplikasi Web.
2. Salin config ke `js/firebase-config.js`.
3. Authentication → Sign-in method → aktifkan **Email/Password** dan **Google**.
4. Authentication → Settings → Authorized domains → tambahkan `USERNAME.github.io` (dan domain sendiri bila dipakai).
5. Firestore Database → Create database → tab Rules → tempel isi `firestore.rules` → Publish.

## Terbit di GitHub Pages
Unggah semua isi folder ke repo, lalu Settings → Pages → Deploy from a branch → `main` / root.

## Uji lokal
`python3 -m http.server` lalu buka http://localhost:8000 (tidak bisa dibuka dengan klik dua kali).

## Catatan
- Config Firebase memang terlihat publik; pengamanan ada di Firestore Rules.
- Lampiran disimpan di Firestore dalam potongan, maks 5 MB per file, sehingga tidak perlu Cloud Storage. Kuota gratis terbatas.
- Masih tampilan contoh: panggilan suara, sebagian menu Pengaturan, foto profil, dan grup.
