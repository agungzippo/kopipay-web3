package services

import (
	"errors"
	"strings"

	"kopipay-golang/internal/models"

	"gorm.io/gorm"
)

type TransactionService struct {
	db *gorm.DB
}

func NewTransactionService(db *gorm.DB) *TransactionService {
	return &TransactionService{db: db}
}

func (s *TransactionService) GetTransactions(filters map[string]interface{}) ([]models.Transaction, error) {
	var transactions []models.Transaction
	query := s.db.Preload("Product")

	// Apply filters
	if wallet, ok := filters["wallet_address"].(string); ok && wallet != "" {
		query = query.Where("wallet_address = ?", wallet)
	}

	if status, ok := filters["status"].(string); ok && status != "" {
		query = query.Where("status = ?", status)
	}

	if productID, ok := filters["product_id"].(uint); ok && productID > 0 {
		query = query.Where("product_id = ?", productID)
	}

	if search, ok := filters["search"].(string); ok && search != "" {
		searchTerm := "%" + strings.ToLower(search) + "%"
		query = query.Joins("JOIN products ON transactions.product_id = products.id").
			Where("LOWER(products.name) LIKE ? OR LOWER(transactions.transaction_hash) LIKE ?", searchTerm, searchTerm)
	}

	err := query.Order("created_at DESC").Find(&transactions).Error
	return transactions, err
}

func (s *TransactionService) GetTransactionByID(id uint) (*models.Transaction, error) {
	var transaction models.Transaction
	err := s.db.Preload("Product").Where("id = ?", id).First(&transaction).Error
	if err != nil {
		return nil, err
	}
	return &transaction, nil
}

func (s *TransactionService) CreateTransaction(tx *models.Transaction) error {
	// Validate product exists and has stock
	var product models.Product
	if err := s.db.Where("id = ? AND is_active = ?", tx.ProductID, true).First(&product).Error; err != nil {
		return errors.New("product not found or inactive")
	}

	if product.Stock < tx.Quantity {
		return errors.New("insufficient stock")
	}

	// Calculate total
	tx.TotalEth = product.PriceEth * float64(tx.Quantity)

	// Start transaction
	return s.db.Transaction(func(txDB *gorm.DB) error {
		// Create transaction record
		if err := txDB.Create(tx).Error; err != nil {
			return err
		}

		// Update product stock
		newStock := product.Stock - tx.Quantity
		if err := txDB.Model(&product).Update("stock", newStock).Error; err != nil {
			return err
		}

		return nil
	})
}

func (s *TransactionService) UpdateTransactionStatus(id uint, status string) error {
	validStatuses := []string{"pending", "completed", "failed", "refunded"}
	isValid := false
	for _, s := range validStatuses {
		if s == status {
			isValid = true
			break
		}
	}
	if !isValid {
		return errors.New("invalid status")
	}

	return s.db.Model(&models.Transaction{}).Where("id = ?", id).Update("status", status).Error
}

func (s *TransactionService) VerifyTransaction(txHash string) (*models.Transaction, error) {
	var transaction models.Transaction
	err := s.db.Preload("Product").Where("transaction_hash = ?", txHash).First(&transaction).Error
	if err != nil {
		return nil, err
	}
	return &transaction, nil
}

func (s *TransactionService) GetTransactionsByWallet(walletAddress string) ([]models.Transaction, error) {
	var transactions []models.Transaction
	err := s.db.Preload("Product").
		Where("wallet_address = ?", walletAddress).
		Order("created_at DESC").
		Find(&transactions).Error
	return transactions, err
}

func (s *TransactionService) GetTransactionStatistics() (map[string]interface{}, error) {
	var stats struct {
		TotalTransactions     int64   `json:"total_transactions"`
		CompletedTransactions int64   `json:"completed_transactions"`
		PendingTransactions   int64   `json:"pending_transactions"`
		FailedTransactions    int64   `json:"failed_transactions"`
		TotalVolumeEth        float64 `json:"total_volume_eth"`
		TotalVolumeUsd        float64 `json:"total_volume_usd"`
		UniqueWallets         int64   `json:"unique_wallets"`
	}

	// Total transactions
	s.db.Model(&models.Transaction{}).Count(&stats.TotalTransactions)

	// Status counts
	s.db.Model(&models.Transaction{}).Where("status = ?", "completed").Count(&stats.CompletedTransactions)
	s.db.Model(&models.Transaction{}).Where("status = ?", "pending").Count(&stats.PendingTransactions)
	s.db.Model(&models.Transaction{}).Where("status = ?", "failed").Count(&stats.FailedTransactions)

	// Volume calculations
	s.db.Model(&models.Transaction{}).Where("status = ?", "completed").Select("COALESCE(SUM(total_eth), 0)").Scan(&stats.TotalVolumeEth)
	s.db.Model(&models.Transaction{}).Where("status = ?", "completed").Select("COALESCE(SUM(total_usd), 0)").Scan(&stats.TotalVolumeUsd)

	// Unique wallets
	s.db.Model(&models.Transaction{}).Distinct("wallet_address").Count(&stats.UniqueWallets)

	return map[string]interface{}{
		"total_transactions":     stats.TotalTransactions,
		"completed_transactions": stats.CompletedTransactions,
		"pending_transactions":   stats.PendingTransactions,
		"failed_transactions":    stats.FailedTransactions,
		"total_volume_eth":       stats.TotalVolumeEth,
		"total_volume_usd":       stats.TotalVolumeUsd,
		"unique_wallets":         stats.UniqueWallets,
	}, nil
}
