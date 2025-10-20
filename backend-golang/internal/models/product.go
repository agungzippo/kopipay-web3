package models

import (
	"time"

	"gorm.io/gorm"
)

type Product struct {
	ID                uint      `json:"id" gorm:"primaryKey"`
	Name              string    `json:"name" gorm:"not null;size:255"`
	Description       string    `json:"description" gorm:"type:text"`
	PriceEth          float64   `json:"price_eth" gorm:"not null"`
	PriceUsd          float64   `json:"price_usd"`
	Stock             int       `json:"stock" gorm:"not null;default:0"`
	Category          string    `json:"category" gorm:"not null;size:100"`
	Emoji             string    `json:"emoji" gorm:"size:10"`
	ImageUrl          string    `json:"image_url"`
	Rating            float64   `json:"rating" gorm:"default:0"`
	Discount          float64   `json:"discount" gorm:"default:0"`
	OriginalPriceEth  float64   `json:"original_price_eth"`
	CreatedAt         time.Time `json:"created_at"`
	UpdatedAt         time.Time `json:"updated_at"`
}

// BeforeCreate hook to set default values
func (p *Product) BeforeCreate(tx *gorm.DB) error {
	if p.OriginalPriceEth == 0 {
		p.OriginalPriceEth = p.PriceEth
	}
	return nil
}

// TableName specifies the table name for the Product model
func (Product) TableName() string {
	return "products"
}
=======
package models

import (
	"time"

	"gorm.io/gorm"
)

type Product struct {
	ID                uint      `json:"id" gorm:"primaryKey"`
	Name              string    `json:"name" gorm:"not null;size:255"`
	Description       string    `json:"description" gorm:"type:text"`
	PriceEth          float64   `json:"price_eth" gorm:"not null"`
	PriceUsd          float64   `json:"price_usd"`
	Stock             int       `json:"stock" gorm:"not null;default:0"`
	Category          string    `json:"category" gorm:"not null;size:100"`
	Emoji             string    `json:"emoji" gorm:"size:10"`
	ImageUrl          string    `json:"image_url"`
	Rating            float64   `json:"rating" gorm:"default:0"`
	Discount          float64   `json:"discount" gorm:"default:0"`
	OriginalPriceEth  float64   `json:"original_price_eth"`
	CreatedAt         time.Time `json:"created_at"`
	UpdatedAt         time.Time `json:"updated_at"`
}

// BeforeCreate hook to set default values
func (p *Product) BeforeCreate(tx *gorm.DB) error {
	if p.OriginalPriceEth == 0 {
		p.OriginalPriceEth = p.PriceEth
	}
	return nil
}

// TableName specifies the table name for the Product model
func (Product) TableName() string {
	return "products"
}

// SampleProducts returns sample coffee products for seeding
func SampleProducts() []Product {
	return []Product{
		{
			Name:             "Espresso",
			Description:      "Rich and bold espresso shot, perfect for a quick energy boost",
			PriceEth:         0.001,
			PriceUsd:         2.50,
			Stock:            50,
			Category:         "Hot Coffee",
			Emoji:            "☕",
			Rating:           4.8,
			Discount:         0,
			OriginalPriceEth: 0.001,
		},
		{
			Name:             "Cappuccino",
			Description:      "Creamy cappuccino with perfect foam and rich espresso",
			PriceEth:         0.002,
			PriceUsd:         5.00,
			Stock:            30,
			Category:         "Hot Coffee",
			Emoji:            "☕",
			Rating:           4.9,
			Discount:         10,
			OriginalPriceEth: 0.0022,
		},
		{
			Name:             "Latte",
			Description:      "Smooth latte with steamed milk and espresso",
			PriceEth:         0.0025,
			PriceUsd:         6.25,
			Stock:            40,
			Category:         "Hot Coffee",
			Emoji:            "☕",
			Rating:           4.7,
			Discount:         0,
			OriginalPriceEth: 0.0025,
		},
		{
			Name:             "Cold Brew",
			Description:      "Smooth cold brew coffee, perfect for hot days",
			PriceEth:         0.002,
			PriceUsd:         5.00,
			Stock:            25,
			Category:         "Cold Coffee",
			Emoji:            "🧊",
			Rating:           4.6,
			Discount:         5,
			OriginalPriceEth: 0.0021,
		},
		{
			Name:             "Mocha",
			Description:      "Delicious chocolate coffee with whipped cream",
			PriceEth:         0.003,
			PriceUsd:         7.50,
			Stock:            35,
			Category:         "Specialty",
			Emoji:            "🍫",
			Rating:           4.8,
			Discount:         0,
			OriginalPriceEth: 0.003,
		},
		{
			Name:             "Americano",
			Description:      "Classic americano, espresso with hot water",
			PriceEth:         0.0015,
			PriceUsd:         3.75,
			Stock:            45,
			Category:         "Hot Coffee",
			Emoji:            "☕",
			Rating:           4.5,
			Discount:         0,
			OriginalPriceEth: 0.0015,
		},
		{
			Name:             "Iced Coffee",
			Description:      "Refreshing iced coffee over ice",
			PriceEth:         0.002,
			PriceUsd:         5.00,
			Stock:            20,
			Category:         "Cold Coffee",
			Emoji:            "🧊",
			Rating:           4.4,
			Discount:         15,
			OriginalPriceEth: 0.00235,
		},
		{
			Name:             "Macchiato",
			Description:      "Espresso macchiato with a touch of milk foam",
			PriceEth:         0.0025,
			PriceUsd:         6.25,
			Stock:            30,
			Category:         "Hot Coffee",
			Emoji:            "☕",
			Rating:           4.7,
			Discount:         0,
			OriginalPriceEth: 0.0025,
		},
		{
			Name:             "Green Tea Latte",
			Description:      "Smooth green tea blended with steamed milk and honey",
			PriceEth:         0.0028,
			PriceUsd:         7.00,
			Stock:            25,
			Category:         "Tea",
			Emoji:            "🍵",
			Rating:           4.6,
			Discount:         0,
			OriginalPriceEth: 0.0028,
		},
	}
}
