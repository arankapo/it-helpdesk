# IT Helpdesk Dashboard

Aplikasi manajemen tiket IT Support berbasis web untuk membantu tim IT dalam mengelola dan melacak keluhan pengguna secara efisien.

**Live Demo**: [https://it-helpdesk-rian.vercel.app](https://it-helpdesk-rian.vercel.app)

![Dashboard Preview](./preview.png)

## Fitur

- **Dashboard** — ringkasan metrik tiket (terbuka, dalam proses, selesai) dan grafik kategori keluhan
- **Manajemen Tiket** — tambah tiket baru, filter berdasarkan status/prioritas, update status langsung dari tabel
- **Detail Tiket** — lihat detail lengkap setiap tiket
- **Laporan** — analisis distribusi status, prioritas, dan kategori tiket

## Teknologi

- [Next.js 14](https://nextjs.org/) — React framework
- [Tailwind CSS](https://tailwindcss.com/) — utility-first CSS
- React Context API — state management
- Google Fonts (Plus Jakarta Sans)

## Cara Menjalankan

```bash
# Clone repository
git clone https://github.com/arankapo/it-helpdesk.git
cd it-helpdesk

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Deploy ke Vercel

```bash
npm install -g vercel
vercel
```

## Struktur Project

```
it-helpdesk/
├── app/
│   ├── components/
│   │   ├── Sidebar.js       # Navigasi sidebar
│   │   ├── Badges.js        # Komponen badge status & prioritas
│   │   └── TicketModal.js   # Form tambah tiket
│   ├── tiket/
│   │   └── page.js          # Halaman manajemen tiket
│   ├── laporan/
│   │   └── page.js          # Halaman laporan & analitik
│   ├── globals.css
│   ├── layout.js
│   └── page.js              # Dashboard utama
└── lib/
    └── TicketContext.js      # Global state management
```

## Developer

**Rian Rizki Prayogo** — IT Support & Web Developer  
[GitHub](https://github.com/arankapo) · [LinkedIn](#) · [Email](mailto:rian.prayogo@icloud.com)
