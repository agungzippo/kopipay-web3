package services

import (
	"errors"
	"strings"

	"kopipay-golang/internal/models"

	"gorm.io/gorm"
)

type ProductService struct {
	db *gorm.DB
}

func NewProductService(db *gorm.DB) *ProductService {
	return &ProductService{db: db}
}

func (s *ProductService) GetProducts(filters map[string]interface{}) ([]models.Product, error) {
	var products []models.Product
	query := s.db.Where("is_active = ?", true)

	// Apply filters
	if category, ok := filters["category"].(string); ok && category != "" {
		query = query.Where("category = ?", category)
	}

	if search, ok := filters["search"].(string); ok && search != "" {
		searchTerm := "%" + strings.ToLower(search) + "%"
		query = query.Where("LOWER(name) LIKE ? OR LOWER(description) LIKE ?", searchTerm, searchTerm)
	}

	if minPrice, ok := filters["min_price"].(float64); ok {
		query = query.Where("price_eth >= ?", minPrice)
	}

	if maxPrice, ok := filters["max_price"].(float64); ok {
		query = query.Where("price_eth <= ?", maxPrice)
	}

	if inStock, ok := filters["in_stock"].(bool); ok && inStock {
		query = query.Where("stock > 0")
	}

	err := query.Order("created_at DESC").Find(&products).Error
	return products, err
}

func (s *ProductService) GetProductByID(id uint) (*models.Product, error) {
	var product models.Product
	err := s.db.Where("id = ? AND is_active = ?", id, true).First(&product).Error
	if err != nil {
		return nil, err
	}
	return &product, nil
}

func (s *ProductService) CreateProduct(product *models.Product) error {
	return s.db.Create(product).Error
}

func (s *ProductService) UpdateProduct(id uint, updates map[string]interface{}) error {
	return s.db.Model(&models.Product{}).Where("id = ?", id).Updates(updates).Error
}

func (s *ProductService) DeleteProduct(id uint) error {
	// Soft delete by setting is_active to false
	return s.db.Model(&models.Product{}).Where("id = ?", id).Update("is_active", false).Error
}

func (s *ProductService) UpdateStock(id uint, newStock int) error {
	if newStock < 0 {
		return errors.New("stock cannot be negative")
	}
	return s.db.Model(&models.Product{}).Where("id = ?", id).Update("stock", newStock).Error
}

func (s *ProductService) GetCategories() ([]string, error) {
	var categories []string
	err := s.db.Model(&models.Product{}).
		Where("is_active = ?", true).
		Distinct().
		Pluck("category", &categories).Error
	return categories, err
}

func (s *ProductService) GetProductStatistics() (map[string]interface{}, error) {
	var stats struct {
		TotalProducts   int64 `json:"total_products"`
		ActiveProducts  int64 `json:"active_products"`
		OutOfStock      int64 `json:"out_of_stock"`
		TotalCategories int64 `json:"total_categories"`
	}

	// Total products
	s.db.Model(&models.Product{}).Count(&stats.TotalProducts)

	// Active products
	s.db.Model(&models.Product{}).Where("is_active = ?", true).Count(&stats.ActiveProducts)

	// Out of stock
	s.db.Model(&models.Product{}).Where("stock = 0 AND is_active = ?", true).Count(&stats.OutOfStock)

	// Total categories
	s.db.Model(&models.Product{}).Where("is_active = ?", true).Distinct("category").Count(&stats.TotalCategories)

	return map[string]interface{}{
		"total_products":   stats.TotalProducts,
		"active_products":  stats.ActiveProducts,
		"out_of_stock":     stats.OutOfStock,
		"total_categories": stats.TotalCategories,
	}, nil
}
