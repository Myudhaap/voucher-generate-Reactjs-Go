package routes

import (
	"backend/controllers"
	"backend/repositories"
	"backend/services"
	"database/sql"

	"github.com/gin-gonic/gin"
)

func VoucherRoute(r *gin.RouterGroup, db *sql.DB) {
	productRepository := repositories.NewVoucherRepository(db)
	productService := services.NewVoucherService(productRepository)
	productController := controllers.NewVoucherController(productService)

	r.POST("/check", productController.Check)
	r.POST("/generate", productController.Generate)
}
