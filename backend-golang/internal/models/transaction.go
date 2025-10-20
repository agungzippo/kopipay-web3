package models

import (
	"time"

	"gorm.io/gorm"
)

type Transaction struct {
	ID               uint      `json:"id" gorm:"primaryKey"`
	ProductID        uint      `json:"product_id" gorm:"not null"`
	WalletAddress    string    `json:"wallet_address" gorm:"not null;size:42;index"`
	Quantity         int       `json:"quantity" gorm:"not null"`
	TotalEth         float64   `json:"total_eth" gorm:"not null;type:decimal(18,8)"`
	TotalUsd         *float64  `json:"total_usd" gorm:"type:decimal(10,2)"`
	TransactionHash  string    `json:"transaction_hash" gorm:"unique;size:66"`
	BlockchainTxHash *string   `json:"blockchain_tx_hash" gorm:"size:66"`
	Status           string    `json:"status" gorm:"not null;default:'pending';index"`
	ContractAddress  *string   `json:"contract_address" gorm:"size:42"`
	GasUsed          *int64    `json:"gas_used"`
	GasPrice         *float64  `json:"gas_price" gorm:"type:decimal(18,8)"`
	Network          *string   `json:"network" gorm:"size:50;default:'sepolia'"`
	Metadata         string    `json:"metadata" gorm:"type:json"`
	CreatedAt        time.Time `json:"created_at"`
	UpdatedAt        time.Time `json:"updated_at"`

	// Relations
	Product Product `json:"product,omitempty" gorm:"foreignKey:ProductID"`
}

// TableName specifies the table name for GORM
func (Transaction) TableName() string {
	return "transactions"
}

// Status constants
const (
	StatusPending   = "pending"
	StatusCompleted = "completed"
	StatusFailed    = "failed"
	StatusRefunded  = "refunded"
)

// Scopes
func (t *Transaction) IsCompleted() bool {
	return t.Status == StatusCompleted
}

func (t *Transaction) IsPending() bool {
	return t.Status == StatusPending
}

// Hooks
func (t *Transaction) BeforeCreate(tx *gorm.DB) error {
	if t.Network == nil {
		defaultNetwork := "sepolia"
		t.Network = &defaultNetwork
	}
	return nil
}

// GORM Scopes
func ByWallet(walletAddress string) func(db *gorm.DB) *gorm.DB {
	return func(db *gorm.DB) *gorm.DB {
		return db.Where("wallet_address = ?", walletAddress)
	}
}

func Completed(db *gorm.DB) *gorm.DB {
	return db.Where("status = ?", StatusCompleted)
}

func Pending(db *gorm.DB) *gorm.DB {
	return db.Where("status = ?", StatusPending)
}
