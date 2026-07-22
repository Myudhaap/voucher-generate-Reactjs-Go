package main

import (
	"backend/config"
	"backend/data/dtos/res"
	middlewares "backend/middleware"
	"backend/routes"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	godotenv.Load()
	config.ConnectDB()

	r := gin.Default()
	r.Use(middlewares.ErrorHandler())

	r.Use(middlewares.CorsHandler())

	r.GET("check-health", func(c *gin.Context) {
		c.JSON(http.StatusOK, res.CommonResponse[any]{
			StatusCode: http.StatusOK,
			Message:    "Status Ok",
		})
	})

	api := r.Group("/api")
	{
		routes.VoucherRoute(api, config.Db)
	}

	port := os.Getenv("PORT")
	r.Run(port)
}
