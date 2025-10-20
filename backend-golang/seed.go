package main

import (
	"log"

	"kopipay-golang/internal/models"

	"gorm.io/gorm"
)

func seedDatabase(db *gorm.DB) {
	log.Println("Seeding database with sample products...")

	// Check if products already exist
	var count int64
	db.Model(&models.Product{}).Count(&count)
	if count > 0 {
		log.Println("Products already exist, skipping seed")
		return
	}

	// Seed products
	products := models.SampleProducts()
	for _, product := range products {
		if err := db.Create(&product).Error; err != nil {
			log.Printf("Error seeding product %s: %v", product.Name, err)
		} else {
			log.Printf("Seeded product: %s", product.Name)
		}
	}

	log.Println("Database seeding completed")
}
