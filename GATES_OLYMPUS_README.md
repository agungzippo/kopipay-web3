# Gates of Olympus 1000 - Slot Game

Game slot **Gates of Olympus 1000** yang terinspirasi dari game slot populer dengan tampilan yang mirip, namun dengan sistem game logic yang kita atur sendiri.

## 🎮 Fitur Game

### Gameplay
- **Grid 6x5**: Slot grid dengan 30 posisi simbol
- **Tumble/Cascade System**: Simbol yang menang akan hilang dan digantikan simbol baru dari atas
- **Win Condition**: Menang dengan 8+ simbol yang sama (tidak perlu berurutan)
- **Multiplier System**: Multiplier meningkat setiap kemenangan berturut-turut dalam satu spin
- **Random Multiplier Orbs**: Orb multiplier (2x-500x) yang muncul secara random

### Simbol Game

#### High Value Symbols
- **Z (Zeus)** - 50x - Simbol tertinggi
- **L (Lightning)** - 25x - Petir
- **C (Crown)** - 12x - Mahkota
- **H (Chalice)** - 8x - Piala
- **R (Ring)** - 5x - Cincin

#### Low Value Symbols (Gems)
- **♦ Red Gem** - 2x
- **♦ Blue Gem** - 1.5x
- **♦ Green Gem** - 1.2x
- **♦ Purple Gem** - 1x
- **♦ Yellow Gem** - 0.8x

### Kontrol Game

#### Bet Controls
- **Tombol - (Minus)**: Kurangi bet
- **Tombol + (Plus)**: Tambah bet
- **Tombol MAX**: Set bet ke maksimum yang bisa dibeli
- **Quick Bet**: Tombol cepat untuk bet 200, 500, 1K, 2K, 5K, 10K

#### Bet Range
- **Minimum Bet**: Rp 200
- **Maximum Bet**: Rp 100.000

#### Game Controls
- **SPIN**: Putar slot (disabled saat spinning atau balance tidak cukup)
- **AUTO**: Toggle auto-spin (fitur untuk spin otomatis)

### Sistem Kemenangan

#### Perhitungan Win
```
Win Amount = Jumlah Simbol × Nilai Simbol × Bet × Multiplier
```

#### Contoh:
- 10 simbol Zeus (50x) dengan bet Rp 1.000 dan multiplier 3x
- Win = 10 × 50 × 1.000 × 3 = Rp 1.500.000

### Multiplier Orbs
- Muncul secara random (30% chance)
- Nilai: 2x, 3x, 5x, 10x, 15x, 20x, 50x, 100x, 500x
- Ditambahkan ke multiplier saat ada kemenangan
- Animasi floating dengan efek glow

## 🎨 Desain & Animasi

### Visual Effects
- **Background**: Gradient tema Olympus dengan efek parallax
- **Stars**: Bintang-bintang berkedip di background
- **Lightning Effects**: Efek petir vertikal
- **Glow Effects**: Efek cahaya pada simbol winning
- **Particle Effects**: Efek partikel pada kemenangan besar

### Animasi
- **Slide Down**: Simbol baru jatuh dari atas
- **Pulse**: Simbol winning berdenyut
- **Bounce**: Animasi bouncing untuk kemenangan
- **Scale**: Simbol winning membesar
- **Spin**: Animasi spinning saat loading

### Color Scheme
- **Primary**: Gold/Yellow (tema Olympus)
- **Background**: Purple/Indigo gradient
- **Accents**: Orange, Blue, Pink untuk simbol
- **Borders**: Golden borders dengan glow effect

## 📁 Struktur File

```
frontend/src/
├── pages/
│   └── gates-olympus.jsx          # Halaman utama game
└── components/GatesOfOlympus/
    ├── SlotGrid.jsx               # Grid 6x5 untuk simbol
    ├── Symbol.jsx                 # Komponen simbol individual
    ├── ControlPanel.jsx           # Panel kontrol bet & spin
    ├── WinDisplay.jsx             # Display kemenangan
    └── MultiplierOrbs.jsx         # Orb multiplier floating
```

## 🚀 Cara Menjalankan

### Development Mode
```bash
cd frontend
npm install
npm run dev
```

Akses game di: `http://localhost:3000/gates-olympus`

### Production Build
```bash
cd frontend
npm run build
npm start
```

## 🎯 Game Logic

### Random Number Generator (RNG)
- Menggunakan weighted random untuk distribusi simbol
- High value symbols memiliki weight lebih rendah (lebih jarang muncul)
- Low value symbols memiliki weight lebih tinggi (lebih sering muncul)

### Win Detection Algorithm
1. Hitung jumlah setiap jenis simbol di grid
2. Jika ada simbol dengan jumlah ≥ 8, itu adalah win
3. Tandai posisi simbol yang menang
4. Hitung total kemenangan
5. Hapus simbol yang menang
6. Jatuhkan simbol baru dari atas (tumble)
7. Ulangi deteksi win sampai tidak ada kemenangan lagi

### Tumble System
1. Simbol winning dihapus dari grid
2. Simbol di atasnya jatuh ke bawah mengisi ruang kosong
3. Simbol baru di-generate untuk mengisi baris atas
4. Animasi slide down untuk simbol baru
5. Check win lagi dengan multiplier yang meningkat

## 🎲 Probabilitas

### Symbol Weight Distribution
- Zeus (50x): 5% chance
- Lightning (25x): 8% chance
- Crown (12x): 10% chance
- Chalice (8x): 12% chance
- Ring (5x): 15% chance
- Gems: 50% chance (10% each)

### Multiplier Orbs
- Chance to appear: 30%
- Number of orbs: 1-4 random
- Values distributed randomly

## 🔧 Customization

### Mengubah Bet Range
Edit di `gates-olympus.jsx`:
```javascript
const betOptions = [200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000];
```

### Mengubah Symbol Values
Edit di `gates-olympus.jsx` function `getRandomSymbol()`:
```javascript
const symbols = [
  { type: 'zeus', value: 50, weight: 5 },
  // ... ubah value dan weight sesuai kebutuhan
];
```

### Mengubah Win Condition
Edit di `gates-olympus.jsx` function `checkWins()`:
```javascript
if (positions.length >= 8) { // Ubah angka 8 untuk win condition berbeda
  hasWin = true;
  // ...
}
```

## 🎨 Styling

Game menggunakan **Tailwind CSS** untuk styling dengan:
- Gradient backgrounds
- Custom animations
- Shadow effects
- Responsive design
- Hover effects

## 📱 Responsive Design

Game responsive untuk berbagai ukuran layar:
- Desktop: Full layout dengan semua efek
- Tablet: Layout adjusted
- Mobile: Optimized untuk layar kecil

## 🐛 Known Issues

1. ~~Hydration error dengan random stars~~ - **FIXED**: Menggunakan fixed positions
2. Background image `/olympus-bg.jpg` tidak ada (optional, game tetap bagus tanpa ini)

## 🔮 Future Enhancements

- [ ] Sound effects untuk spin, win, dan button clicks
- [ ] Background music tema Olympus
- [ ] Free spins bonus feature
- [ ] Scatter symbols untuk trigger bonus
- [ ] Leaderboard system
- [ ] Save/load game state
- [ ] History of spins
- [ ] Statistics dashboard
- [ ] Mobile touch gestures
- [ ] Progressive jackpot

## 📄 License

Game ini dibuat untuk tujuan edukasi dan hiburan. Tidak untuk tujuan komersial.

## 👨‍💻 Developer Notes

### Tech Stack
- **Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Language**: JavaScript (JSX)

### Performance
- Optimized animations dengan CSS transforms
- Efficient re-renders dengan React state management
- Smooth 60fps animations

### Code Quality
- Clean component structure
- Reusable components
- Clear naming conventions
- Commented complex logic

---

**Selamat Bermain! Semoga Zeus memberkati Anda dengan kemenangan besar! ⚡🏆**
