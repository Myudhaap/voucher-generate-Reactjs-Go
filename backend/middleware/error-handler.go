package middlewares

import (
	"backend/data/dtos/res"
	"backend/exception"
	"net/http"

	"github.com/gin-gonic/gin"
)

func ErrorHandler() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Next()

		if len(c.Errors) > 0 {
			err := c.Errors.Last().Err

			if appErr, ok := err.(*exception.AppError); ok {
				c.JSON(appErr.StatusCode, res.CommonResponse[any]{
					StatusCode: appErr.StatusCode,
					Message:    appErr.Message,
				})
			} else {
				c.JSON(http.StatusInternalServerError, res.CommonResponse[any]{
					StatusCode: http.StatusInternalServerError,
					Message:    "Internal Server Error",
				})
			}

			c.Abort()
		}
	}
}
