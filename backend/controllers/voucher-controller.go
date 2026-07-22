package controllers

import (
	"net/http"

	"backend/data/dtos/req"
	"backend/data/dtos/res"
	"backend/exception"
	"backend/services"

	"github.com/gin-gonic/gin"
)

type VoucherController struct {
	service services.VoucherService
}

func NewVoucherController(service services.VoucherService) *VoucherController {
	return &VoucherController{service: service}
}

func (ctrl *VoucherController) Check(c *gin.Context) {
	var req req.CheckRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.Error(exception.BadRequest(err.Error()))
		return
	}

	resp, err := ctrl.service.CheckVoucherExists(&req)
	if err != nil {
		c.Error(err)
		return
	}

	c.JSON(http.StatusOK, res.CommonResponse[res.CheckResponse]{
		StatusCode: http.StatusOK,
		Message:    "Successfully check flight.",
		Data:       *resp,
	})
}

func (ctrl *VoucherController) Generate(c *gin.Context) {
	var req req.GenerateRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.Error(exception.BadRequest(err.Error()))
		return
	}

	resp, err := ctrl.service.GenerateSeatsAndSave(&req)
	if err != nil {
		c.Error(err)
		return
	}

	c.JSON(http.StatusOK, res.CommonResponse[res.GenerateResponse]{
		StatusCode: http.StatusOK,
		Message:    "Successfully generate voucher.",
		Data:       *resp,
	})
}
