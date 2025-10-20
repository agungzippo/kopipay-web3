package handlers

import (
	"net/http"
	"strconv"

	"kopipay-golang/internal/models"
	"kopipay-golang/internal/services"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type TransactionHandler struct {
	transactionService *services.TransactionService
	jwtSecret          []byte
}

func NewTransactionHandler(ts *services.TransactionService) *TransactionHandler {
	return &TransactionHandler{
		transactionService: ts,
		jwtSecret:          []byte("your-super-secret-jwt-key-change-this-in-production"),
	}
}

func (h *TransactionHandler) GetTransactions(c *gin.Context) {
	filters := make(map[string]interface{})

	// Parse query parameters
	if wallet := c.Query("wallet_address"); wallet != "" {
		filters["wallet_address"] = wallet
	}

	if status := c.Query("status"); status != "" {
		filters["status"] = status
	}

	if productIDStr := c.Query("product_id"); productIDStr != "" {
		if productID, err := strconv.ParseUint(productIDStr, 10, 32); err == nil {
			filters["product_id"] = uint(productID)
		}
	}

	if search := c.Query("search"); search != "" {
		filters["search"] = search
	}

	transactions, err := h.transactionService.GetTransactions(filters)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch transactions"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"transactions": transactions})
}

func (h *TransactionHandler) GetTransaction(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid transaction ID"})
		return
	}

	transaction, err := h.transactionService.GetTransactionByID(uint(id))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Transaction not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"transaction": transaction})
}

func (h *TransactionHandler) CreateTransaction(c *gin.Context) {
	var transaction models.Transaction
	if err := c.ShouldBindJSON(&transaction); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if err := h.transactionService.CreateTransaction(&transaction); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"transaction": transaction})
}

func (h *TransactionHandler) UpdateTransactionStatus(c *gin.Context) {
	idStr := c.Param("id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid transaction ID"})
		return
	}

	var req struct {
		Status string `json:"status" binding:"required"`
	}
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if err := h.transactionService.UpdateTransactionStatus(uint(id), req.Status); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Transaction status updated successfully"})
}

func (h *TransactionHandler) VerifyTransaction(c *gin.Context) {
	var req struct {
		TransactionHash string `json:"transaction_hash" binding:"required"`
	}
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	transaction, err := h.transactionService.VerifyTransaction(req.TransactionHash)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Transaction not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"transaction": transaction})
}

func (h *TransactionHandler) GetTransactionsByWallet(c *gin.Context) {
	walletAddress := c.Param("address")
	if walletAddress == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Wallet address is required"})
		return
	}

	transactions, err := h.transactionService.GetTransactionsByWallet(walletAddress)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch transactions"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"transactions": transactions})
}

func (h *TransactionHandler) GetStatistics(c *gin.Context) {
	stats, err := h.transactionService.GetTransactionStatistics()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch statistics"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"statistics": stats})
}

// Auth endpoints
func (h *TransactionHandler) Login(c *gin.Context) {
	var req struct {
		WalletAddress string `json:"wallet_address" binding:"required"`
		Signature     string `json:"signature" binding:"required"`
		Message       string `json:"message" binding:"required"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// TODO: Verify signature (implement Web3 signature verification)
	// For now, just create a JWT token

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"wallet_address": req.WalletAddress,
		"exp":            jwt.TimeFunc().Add(24 * 60 * 60 * 1000000000).Unix(), // 24 hours
	})

	tokenString, err := token.SignedString(h.jwtSecret)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate token"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"token": tokenString,
		"user": gin.H{
			"wallet_address": req.WalletAddress,
		},
	})
}

func (h *TransactionHandler) Logout(c *gin.Context) {
	// In a stateless JWT system, logout is handled client-side
	c.JSON(http.StatusOK, gin.H{"message": "Logged out successfully"})
}

func (h *TransactionHandler) GetUserProfile(c *gin.Context) {
	walletAddress, exists := c.Get("wallet_address")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

	// Get user statistics
	transactions, err := h.transactionService.GetTransactionsByWallet(walletAddress.(string))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch user data"})
		return
	}

	totalSpent := 0.0
	completedTx := 0
	for _, tx := range transactions {
		if tx.Status == "completed" {
			totalSpent += tx.TotalEth
			completedTx++
		}
	}

	c.JSON(http.StatusOK, gin.H{
		"wallet_address":         walletAddress,
		"total_transactions":     len(transactions),
		"completed_transactions": completedTx,
		"total_spent_eth":        totalSpent,
	})
}

func (h *TransactionHandler) AuthMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header required"})
			c.Abort()
			return
		}

		// Extract token from "Bearer <token>"
		tokenString := authHeader
		if len(authHeader) > 7 && authHeader[:7] == "Bearer " {
			tokenString = authHeader[7:]
		}

		token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
			return h.jwtSecret, nil
		})

		if err != nil || !token.Valid {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid token"})
			c.Abort()
			return
		}

		if claims, ok := token.Claims.(jwt.MapClaims); ok {
			c.Set("wallet_address", claims["wallet_address"])
		}

		c.Next()
	}
}
