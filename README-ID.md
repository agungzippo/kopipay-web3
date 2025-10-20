# ☕ KopiPay Web3 - Marketplace Kopi Terdesentralisasi

[![English](https://img.shields.io/badge/English-README-blue.svg)](README.md)
[![Bahasa Indonesia](https://img.shields.io/badge/Bahasa%20Indonesia-README-red.svg)](README-ID.md)

Marketplace kopi modern yang terdesentralisasi yang dibangun di blockchain Ethereum, menampilkan pembayaran Web3, smart contract, dan antarmuka pengguna yang indah.

## 🌟 Fitur Utama

- **🛒 Marketplace Terdesentralisasi**: Beli dan jual produk kopi menggunakan Ethereum
- **💳 Pembayaran Web3**: Transaksi blockchain langsung dengan integrasi MetaMask
- **🔒 Smart Contract**: Transaksi aman yang didukung oleh smart contract Solidity
- **🎨 UI Modern**: Desain yang indah dengan efek glass morphism dan animasi
- **📱 Mobile-First**: Dioptimalkan untuk semua perangkat
- **⚡ Real-time**: Status transaksi langsung dan konfirmasi blockchain
- **🔍 Filter Canggih**: Cari dan filter produk berdasarkan kategori, harga, dan lainnya

## 📸 Screenshots

### Homepage - Halaman Landing
![KopiPay Homepage](screenshots/homepage.png)
*Halaman landing utama yang menampilkan produk kopi unggulan dengan desain glass morphism modern.*

### Halaman Produk - Marketplace
![Halaman Produk](screenshots/products.png)
*Halaman listing produk dengan kemampuan filter dan pencarian canggih.*

### Detail Produk & Pembayaran
![Detail Produk](screenshots/product-detail.png)
*Tampilan produk individual dengan integrasi pembayaran Web3.*

### Modal Pembayaran - Transaksi Web3
![Modal Pembayaran](screenshots/payment-modal.png)
*Integrasi MetaMask untuk pembayaran blockchain yang aman.*

### Dashboard Pengguna
![Dashboard](screenshots/dashboard.png)
*Riwayat transaksi dan manajemen akun pengguna.*

### Desain Responsive Mobile
![Tampilan Mobile](screenshots/mobile-view.png)
*Desain yang sepenuhnya responsive dan dioptimalkan untuk perangkat mobile.*

## 🏗️ Arsitektur

### Frontend (Next.js + React)
- **Framework**: Next.js 13+ dengan App Router
- **Styling**: Tailwind CSS dengan sistem desain kustom
- **Web3**: ethers.js untuk interaksi blockchain
- **Komponen UI**: Komponen kustom dengan animasi

### Backend (Dukungan Multi-bahasa)
- **Laravel (PHP)**: API RESTful untuk manajemen produk
- **Go**: Pemrosesan transaksi berperforma tinggi
- **Database**: Dukungan MySQL/PostgreSQL

### Smart Contract (Solidity)
- **Network**: Ethereum Sepolia testnet
- **Framework**: Hardhat untuk pengembangan dan testing
- **Fitur**: Listing produk, pembayaran aman, pelacakan transaksi

## 🚀 Panduan Instalasi Cepat

### Prasyarat
- Node.js 18+
- Ekstensi browser MetaMask
- Git

### Instalasi

1. **Clone repository**
   ```bash
   git clone https://github.com/agungzippo/kopipay-web3.git
   cd kopipay-web3
   ```

2. **Install dependencies**
   ```bash
   # Frontend
   cd frontend
   npm install

   # Smart Contract
   cd ../smart-contracts
   npm install

   # Backend (pilih salah satu)
   cd ../backend-laravel
   composer install

   # ATAU
   cd ../backend-golang
   go mod download
   ```

3. **Setup Environment**
   ```bash
   # Copy file environment
   cp frontend/.env.example frontend/.env.local
   cp backend-laravel/.env.example backend-laravel/.env
   ```

4. **Jalankan Server Development**
   ```bash
   # Terminal 1: Frontend
   cd frontend
   npm run dev

   # Terminal 2: Smart Contract (opsional)
   cd smart-contracts
   npx hardhat node

   # Terminal 3: Backend (pilih salah satu)
   cd backend-laravel
   php artisan serve

   # ATAU
   cd backend-golang
   go run main.go
   ```

5. **Deploy Smart Contract** (Opsional)
   ```bash
   cd smart-contracts
   npx hardhat run scripts/deploy.js --network sepolia
   ```

## 📁 Struktur Proyek

```
kopipay-web3/
├── frontend/                 # Aplikasi React Next.js
│   ├── src/
│   │   ├── components/       # Komponen UI yang dapat digunakan ulang
│   │   ├── pages/           # Halaman Next.js
│   │   ├── styles/          # Gaya global dan konfigurasi Tailwind
│   │   └── utils/           # Utilitas Web3 dan helper API
│   └── package.json
├── smart-contracts/         # Smart contract Solidity
│   ├── contracts/           # Source code smart contract
│   ├── scripts/             # Script deployment
│   ├── test/                # Test contract
│   └── hardhat.config.js
├── backend-laravel/         # Backend Laravel PHP
│   └── laravel/             # Aplikasi Laravel
├── backend-golang/          # Backend Go
│   ├── internal/            # Package internal
│   └── main.go
├── screenshots/             # Screenshot aplikasi
├── .gitignore
├── README.md                # Versi Inggris
├── README-ID.md             # Versi Indonesia
└── TODO.md
```

## 🔧 Konfigurasi

### Variabel Environment Frontend
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=alamat_contract_anda
NEXT_PUBLIC_INFURA_PROJECT_ID=id_infura_anda
NEXT_PUBLIC_NETWORK=sepolia
```

### Deployment Smart Contract
```javascript
// Update alamat contract setelah deployment
const CONTRACT_ADDRESS = "0x...";
```

## 🧪 Testing

### Smart Contract
```bash
cd smart-contracts
npx hardhat test
```

### Frontend
```bash
cd frontend
npm run test
```

## 🚢 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy ke Vercel
```

### Smart Contract
```bash
cd smart-contracts
npx hardhat run scripts/deploy.js --network mainnet
```

### Backend
- **Laravel**: Deploy ke Heroku, DigitalOcean, atau AWS
- **Go**: Deploy ke Google Cloud Run, AWS Lambda, atau Docker

## 🔐 Fitur Keamanan

- **Autentikasi Wallet**: Integrasi MetaMask yang aman
- **Verifikasi Transaksi**: Validasi transaksi berbasis blockchain
- **Audit Smart Contract**: Dibangun dengan praktik keamanan terbaik
- **Validasi Input**: Validasi komprehensif client dan server-side

## 🎯 Kasus Penggunaan

- **Kedai Kopi**: Jual produk kopi spesial secara online
- **Petani**: Penjualan kopi langsung ke konsumen
- **Kolektor**: Perdagangan kopi langka dan vintage
- **Pedagang**: Marketplace multi-vendor untuk produk kopi

## 🤝 Berkontribusi

1. Fork repository ini
2. Buat branch fitur (`git checkout -b fitur/fitur-hebat`)
3. Commit perubahan Anda (`git commit -m 'Tambah fitur hebat'`)
4. Push ke branch (`git push origin fitur/fitur-hebat`)
5. Buat Pull Request

## 📄 Lisensi

Proyek ini dilisensikan di bawah Lisensi MIT - lihat file [LICENSE](LICENSE) untuk detailnya.

## 🙏 Ucapan Terima Kasih

- Dibuat dengan ❤️ untuk komunitas Web3
- Terinspirasi oleh ekosistem commerce terdesentralisasi yang sedang berkembang
- Terima kasih khusus untuk komunitas Ethereum dan Hardhat

## 📞 Dukungan

Untuk pertanyaan atau dukungan:
- Buka issue di GitHub
- Bergabung dengan komunitas Discord kami
- Periksa dokumentasi

---

**Dibuat dengan ☕ dan Web3**
