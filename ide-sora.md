# Catatan Ide — Karsa (GDGOC IPB)

## Masalah Utama yang Diangkat
- **Prokrastinasi akademik & lemahnya manajemen waktu** pada mahasiswa di Indonesia: tugas yang menumpuk, jadwal kuliah dan tenggat waktu yang tersebar di berbagai platform (seperti SIX dan Edunex), serta kebingungan menentukan prioritas harian.

## Solusi & Fitur Kunci (Berbasis Karsa)

### 1. Notifikasi Proaktif Berbasis Cron Worker
Karsa menyatukan data jadwal kuliah (SIX) dan daftar tugas/tenggat waktu (Edunex), lalu menjalankan *cron worker* untuk mengirim pengingat otomatis ke perangkat mahasiswa:
- **Pengingat Tenggat Tugas**: Jika ada tugas yang jatuh tempo hari ini/malam ini (meskipun sudah diberikan sejak minggu sebelumnya) dan belum dikerjakan, sistem mengirim notifikasi pengingat.
- **Pengingat Jadwal Kelas**: Pengaturan interval pengingat yang bisa dipilih mahasiswa (**1 jam**, **2 jam**, **30 menit**, atau **15 menit** sebelum kelas dimulai), misalnya: *"15 menit lagi akan ada kelas A"*.

### 2. Ringkasan Harian AI (*Summarize* + *Bring Your Own Key*)
- **Bring Your Own Key (BYOK)**: Pengguna dapat memasukkan kunci API AI mereka sendiri.
- **Ringkasan Harian Kontekstual**: AI menggabungkan jadwal kelas hari ini dan tenggat waktu tugas yang ada, lalu menyusun ringkasan singkat yang langsung actionable untuk dibaca mahasiswa.
  - Contoh format: *"Selamat pagi. Hari ini ada kelas pada pukul X dan pukul Y. Setelah kelas, kamu bisa mengerjakan tugas A, B, C, D."*
