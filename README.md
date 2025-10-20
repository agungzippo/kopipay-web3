# ☕ KopiPay Web3 - Decentralized Coffee Marketplace

[![English](https://img.shields.io/badge/English-README-blue.svg)](README.md)
[![Bahasa Indonesia](https://img.shields.io/badge/Bahasa%20Indonesia-README-red.svg)](README-ID.md)

A modern, decentralized coffee marketplace built on Ethereum blockchain, featuring Web3 payments, smart contracts, and a beautiful user interface.

## 🌟 Features

- **🛒 Decentralized Marketplace**: Buy and sell coffee products using Ethereum
- **💳 Web3 Payments**: Direct blockchain transactions with MetaMask integration
- **🔒 Smart Contracts**: Secure transactions powered by Solidity smart contracts
- **🎨 Modern UI**: Beautiful, responsive design with glass morphism effects
- **📱 Mobile-First**: Optimized for all devices
- **⚡ Real-time**: Live transaction status and blockchain confirmations
- **🔍 Advanced Filtering**: Search and filter products by category, price, and more

## 📸 Screenshots

### Homepage - Landing Page
![KopiPay Homepage](screenshots/homepage.png)
*The main landing page showcasing featured coffee products with modern glass morphism design.*

### Products Page - Marketplace
![Products Page](screenshots/products.png)
*Product listing page with advanced filtering and search capabilities.*

### Product Details & Payment
![Product Detail](screenshots/product-detail.png)
*Individual product view with Web3 payment integration.*

### Payment Modal - Web3 Transaction
![Payment Modal](screenshots/payment-modal.png)
*MetaMask integration for secure blockchain payments.*

### User Dashboard
![Dashboard](screenshots/dashboard.png)
*Transaction history and user account management.*

### Mobile Responsive Design
![Mobile View](screenshots/mobile-view.png)
*Fully responsive design optimized for mobile devices.*

## 🏗️ Architecture

### Frontend (Next.js + React)
- **Framework**: Next.js 13+ with App Router
- **Styling**: Tailwind CSS with custom design system
- **Web3**: ethers.js for blockchain interactions
- **UI Components**: Custom components with animations

### Backend (Multi-language Support)
- **Laravel (PHP)**: RESTful API for product management
- **Go**: High-performance transaction processing
- **Database**: MySQL/PostgreSQL support

### Smart Contracts (Solidity)
- **Network**: Ethereum Sepolia testnet
- **Framework**: Hardhat for development and testing
- **Features**: Product listings, secure payments, transaction tracking

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MetaMask browser extension
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/agungzippo/kopipay-web3.git
   cd kopipay-web3
   ```

2. **Install dependencies**
   ```bash
   # Frontend
   cd frontend
   npm install

   # Smart Contracts
   cd ../smart-contracts
   npm install

   # Backend (choose one)
   cd ../backend-laravel
   composer install

   # OR
   cd ../backend-golang
   go mod download
   ```

3. **Environment Setup**
   ```bash
   # Copy environment files
   cp frontend/.env.example frontend/.env.local
   cp backend-laravel/.env.example backend-laravel/.env
   ```

4. **Start Development Servers**
   ```bash
   # Terminal 1: Frontend
   cd frontend
   npm run dev

   # Terminal 2: Smart Contracts (optional)
   cd smart-contracts
   npx hardhat node

   # Terminal 3: Backend (choose one)
   cd backend-laravel
   php artisan serve

   # OR
   cd backend-golang
   go run main.go
   ```

5. **Deploy Smart Contracts** (Optional)
   ```bash
   cd smart-contracts
   npx hardhat run scripts/deploy.js --network sepolia
   ```

## 📁 Project Structure

```
kopipay-web3/
├── frontend/                 # Next.js React application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Next.js pages
│   │   ├── styles/          # Global styles and Tailwind config
│   │   └── utils/           # Web3 utilities and API helpers
│   └── package.json
├── smart-contracts/         # Solidity smart contracts
│   ├── contracts/           # Smart contract source code
│   ├── scripts/             # Deployment scripts
│   ├── test/                # Contract tests
│   └── hardhat.config.js
├── backend-laravel/         # Laravel PHP backend
│   └── laravel/             # Laravel application
├── backend-golang/          # Go backend
│   ├── internal/            # Internal packages
│   └── main.go
├── screenshots/             # Application screenshots
├── .gitignore
├── README.md                # English version
├── README-ID.md             # Indonesian version
└── TODO.md
```

## 🔧 Configuration

### Frontend Environment Variables
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=your_contract_address
NEXT_PUBLIC_INFURA_PROJECT_ID=your_infura_id
NEXT_PUBLIC_NETWORK=sepolia
```

### Smart Contract Deployment
```javascript
// Update contract address after deployment
const CONTRACT_ADDRESS = "0x...";
```

## 🧪 Testing

### Smart Contracts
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
# Deploy to Vercel
```

### Smart Contracts
```bash
cd smart-contracts
npx hardhat run scripts/deploy.js --network mainnet
```

### Backend
- **Laravel**: Deploy to Heroku, DigitalOcean, or AWS
- **Go**: Deploy to Google Cloud Run, AWS Lambda, or Docker

## 🔐 Security Features

- **Wallet Authentication**: Secure MetaMask integration
- **Transaction Verification**: Blockchain-based transaction validation
- **Smart Contract Audits**: Built with security best practices
- **Input Validation**: Comprehensive client and server-side validation

## 🎯 Use Cases

- **Coffee Shops**: Sell specialty coffee products online
- **Farmers**: Direct-to-consumer coffee sales
- **Collectors**: Rare and vintage coffee trading
- **Merchants**: Multi-vendor marketplace for coffee products

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with ❤️ for the Web3 community
- Inspired by the growing decentralized commerce ecosystem
- Special thanks to the Ethereum and Hardhat communities

## 📞 Support

For questions or support:
- Open an issue on GitHub
- Join our Discord community
- Check the documentation

---

**Made with ☕ and Web3**
