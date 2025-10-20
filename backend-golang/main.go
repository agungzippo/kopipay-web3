package main

import (
	"log"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"

	"kopipay-golang/internal/handlers"
	"kopipay-golang/internal/models"
	"kopipay-golang/internal/services"
)

func main() {
	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using system environment variables")
	}

	// Initialize database
	db := initDatabase()
	defer func() {
		sqlDB, _ := db.DB()
		sqlDB.Close()
	}()

	// Auto migrate database
	db.AutoMigrate(&models.Product{}, &models.Transaction{})

	// Seed database with sample data
	seedDatabase(db)

	// Initialize services
	productService := services.NewProductService(db)
	transactionService := services.NewTransactionService(db)

	// Initialize handlers
	productHandler := handlers.NewProductHandler(productService)
	transactionHandler := handlers.NewTransactionHandler(transactionService)

	// Setup Gin router
	r := setupRouter(productHandler, transactionHandler)

	// Get port from environment
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server starting on port %s", port)
	r.Run(":" + port)
}

func initDatabase() *gorm.DB {
	dsn := os.Getenv("DB_DSN")
	if dsn == "" {
		dsn = "root:@tcp(localhost:3306)/kopipay?charset=utf8mb4&parseTime=True&loc=Local"
	}

	db, err := gorm.Open(mysql.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	log.Println("Database connected successfully")
	return db
}

func setupRouter(ph *handlers.ProductHandler, th *handlers.TransactionHandler) *gin.Engine {
	if os.Getenv("GIN_MODE") == "release" {
		gin.SetMode(gin.ReleaseMode)
	}

	r := gin.Default()

	// CORS middleware
	r.Use(func(c *gin.Context) {
		c.Header("Access-Control-Allow-Origin", "*")
		c.Header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
		c.Header("Access-Control-Allow-Headers", "Origin, Content-Type, Accept, Authorization")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	})

	// API routes
	api := r.Group("/api")
	{
		// Products routes
		products := api.Group("/products")
		{
			products.GET("", ph.GetProducts)
			products.POST("", ph.CreateProduct)
			products.GET("/categories", ph.GetCategories)
			products.GET("/:id", ph.GetProduct)
			products.PUT("/:id", ph.UpdateProduct)
			products.DELETE("/:id", ph.DeleteProduct)
			products.PATCH("/:id/stock", ph.UpdateStock)
		}

		// Transactions routes
		transactions := api.Group("/transactions")
		{
			transactions.GET("", th.GetTransactions)
			transactions.POST("", th.CreateTransaction)
			transactions.GET("/statistics", th.GetStatistics)
			transactions.GET("/wallet/:address", th.GetTransactionsByWallet)
			transactions.GET("/:id", th.GetTransaction)
			transactions.PATCH("/:id/status", th.UpdateTransactionStatus)
			transactions.POST("/verify", th.VerifyTransaction)
		}

		// Auth routes
		auth := api.Group("/auth")
		{
			auth.POST("/login", th.Login)
			auth.POST("/logout", th.Logout)
		}

		// User routes
		user := api.Group("/user")
		user.Use(th.AuthMiddleware())
		{
			user.GET("/profile", th.GetUserProfile)
		}
	}

	return r
}
