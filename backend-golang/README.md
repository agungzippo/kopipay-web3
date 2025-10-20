# KopiPay Golang Backend

Backend API untuk KopiPay Web3 yang dibangun dengan Go, Gin, dan GORM.

## Fitur

- ✅ RESTful API untuk Products dan Transactions
- ✅ JWT Authentication dengan wallet signature
- ✅ Database MySQL dengan GORM
- ✅ Web3 integration (Ethereum)
- ✅ CORS support
- ✅ Input validation
- ✅ Error handling

## Struktur Project

```
backend-golang/
├── main.go                 # Entry point aplikasi
├── go.mod                  # Go modules
├── go.sum                  # Dependencies checksum
├── .env                    # Environment variables
├── internal/
│   ├── models/            # Database models
│   │   ├── product.go
│   │   └── transaction.go
│   ├── services/          # Business logic
│   │   ├── product_service.go
│   │   └── transaction_service.go
│   ├── handlers/          # HTTP handlers
│   │   ├── product_handler.go
│   │   └── transaction_handler.go
│   └── utils/             # Utilities (belum diimplementasi)
└── README.md
```

## Setup

### Prerequisites

- Go 1.21+
- MySQL 8.0+
- Git

### Installation

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd backend-golang
   ```

2. **Install dependencies**
   ```bash
   go mod tidy
   ```

3. **Setup environment**
   ```bash
   cp .env.example .env
   # Edit .env dengan konfigurasi database dan Web3
   ```

4. **Setup database**
   ```sql
   CREATE DATABASE kopipay;
   ```

5. **Run migrations**
   ```bash
   go run main.go
   # Aplikasi akan otomatis migrate database saat startup
   ```

6. **Start server**
   ```bash
   go run main.go
   ```

Server akan berjalan di `http://localhost:8080`

## API Endpoints

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (with filters) |
| GET | `/api/products/:id` | Get product by ID |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product (soft delete) |
| PATCH | `/api/products/:id/stock` | Update product stock |
| GET | `/api/products/categories` | Get all categories |

### Transactions

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/transactions` | Get all transactions (with filters) |
| GET | `/api/transactions/:id` | Get transaction by ID |
| POST | `/api/transactions` | Create new transaction |
| PATCH | `/api/transactions/:id/status` | Update transaction status |
| POST | `/api/transactions/verify` | Verify transaction by hash |
| GET | `/api/transactions/wallet/:address` | Get transactions by wallet |
| GET | `/api/transactions/statistics` | Get transaction statistics |

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login with wallet signature |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/user/profile` | Get user profile (protected) |

## Environment Variables

```env
# Server
PORT=8080
GIN_MODE=debug

# Database
DB_DSN=root:@tcp(localhost:3306)/kopipay?charset=utf8mb4&parseTime=True&loc=Local

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Web3
WEB3_NETWORK=sepolia
WEB3_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
WEB3_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000

# CORS
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:8000
```

## Development

### Running Tests
```bash
go test ./...
```

### Building
```bash
go build -o kopipay-backend
```

### Docker (Optional)
```dockerfile
FROM golang:1.21-alpine AS builder
WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN go build -o main .

FROM alpine:latest
RUN apk --no-cache add ca-certificates
WORKDIR /root/
COPY --from=builder /app/main .
CMD ["./main"]
```

## Database Schema

### Products Table
```sql
CREATE TABLE products (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price_eth DECIMAL(18,8) NOT NULL,
    original_price_eth DECIMAL(18,8),
    price_usd DECIMAL(10,2),
    category VARCHAR(100) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    discount INT DEFAULT 0,
    rating DECIMAL(3,2),
    emoji VARCHAR(10),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Transactions Table
```sql
CREATE TABLE transactions (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT UNSIGNED NOT NULL,
    wallet_address VARCHAR(42) NOT NULL,
    quantity INT NOT NULL,
    total_eth DECIMAL(18,8) NOT NULL,
    total_usd DECIMAL(10,2),
    transaction_hash VARCHAR(66) UNIQUE,
    blockchain_tx_hash VARCHAR(66),
    status ENUM('pending', 'completed', 'failed', 'refunded') NOT NULL DEFAULT 'pending',
    contract_address VARCHAR(42),
    gas_used BIGINT,
    gas_price DECIMAL(18,8),
    network VARCHAR(50) DEFAULT 'sepolia',
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id)
);
```

## Error Codes

- `400` - Bad Request (invalid input)
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

This project is licensed under the MIT License.
