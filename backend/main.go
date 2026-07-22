package main

import (
	"backend/config"
	"backend/data/dtos/res"
	middlewares "backend/middleware"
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

	r.GET("check-health", func(c *gin.Context) {
		c.JSON(http.StatusOK, res.CommonResponse[any]{
			StatusCode: http.StatusOK,
			Message:    "Status Ok",
		})
	})

	port := os.Getenv("PORT")
	r.Run(port)
}
