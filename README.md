# Undangan Raul & Ena
Website statis tanpa build. Coba lokal: `python3 -m http.server`, buka http://localhost:8000

## Isi data
Edit `js/config.js`. Taruh foto di `assets/images/` (disarankan WebP, lebar maks. 1200px) dan musik di `assets/`.
Nama tamu: tambahkan `?to=Nama%20Tamu` di ujung link.

## Push ke GitHub
    git init && git add . && git commit -m "Undangan pernikahan"
    git branch -M main
    git remote add origin https://github.com/USERNAME/REPO.git
    git push -u origin main
Lalu Settings > Pages > Deploy from a branch > main / root.

## Catatan
RSVP dikirim lewat WhatsApp. Ucapan hanya tersimpan di browser masing-masing tamu; agar terlihat semua tamu perlu database (mis. Supabase atau Firebase).
