package services

import (
	"fmt"
	"math/rand"
	"net/http"
	"time"

	"backend/data/dtos/req"
	"backend/data/dtos/res"
	"backend/data/models"
	"backend/exception"
	"backend/repositories"
)

type VoucherService interface {
	CheckVoucherExists(req *req.CheckRequest) (*res.CheckResponse, error)
	GenerateSeatsAndSave(req *req.GenerateRequest) (*res.GenerateResponse, error)
}

type voucherService struct {
	repo repositories.VoucherRepository
}

func NewVoucherService(repo repositories.VoucherRepository) VoucherService {
	return &voucherService{repo: repo}
}

func (s *voucherService) CheckVoucherExists(req *req.CheckRequest) (*res.CheckResponse, error) {
	exists, err := s.repo.CheckExists(req.FlightNumber, req.Date)
	if err != nil {
		return nil, err
	}

	return &res.CheckResponse{
		Exists: exists,
	}, nil
}

func (s *voucherService) GenerateSeatsAndSave(req *req.GenerateRequest) (*res.GenerateResponse, error) {
	exists, err := s.repo.CheckExists(req.FlightNumber, req.Date)
	if err != nil {
		return nil, err
	}

	if exists {
		return nil, exception.Custom(http.StatusConflict, fmt.Sprintf("vouchers have already been generated for flight %s on date %s", req.FlightNumber, req.Date))
	}

	combo, ok := models.AircraftCombinations[req.Aircraft]
	if !ok {
		return nil, exception.Custom(http.StatusBadRequest, fmt.Sprintf("invalid aircraft type: '%s'", req.Aircraft))
	}

	occupiedSeats, err := s.repo.GetOccupiedSeats(req.FlightNumber, req.Date)
	if err != nil {
		return nil, err
	}

	r := rand.New(rand.NewSource(time.Now().UnixNano()))
	generatedSeats := make([]string, 0, 3)
	selectedMap := make(map[string]bool)

	attempts := 0
	maxAttempts := 1000

	for len(generatedSeats) < 3 {
		attempts++
		if attempts > maxAttempts {
			return nil, exception.Custom(http.StatusInternalServerError, "insufficient seats available for generation")
		}

		row := r.Intn(combo.MaxRange-combo.MinRange+1) + combo.MinRange
		col := combo.SeatsRow[r.Intn(len(combo.SeatsRow))]
		seatCode := fmt.Sprintf("%d%s", row, col)

		if !selectedMap[seatCode] && !occupiedSeats[seatCode] {
			selectedMap[seatCode] = true
			generatedSeats = append(generatedSeats, seatCode)
		}
	}

	createdAt := time.Now().Format(time.RFC3339)
	voucher := models.Voucher{
		CrewName:     req.Name,
		CrewID:       req.ID,
		FlightNumber: req.FlightNumber,
		FlightDate:   req.Date,
		AircraftType: req.Aircraft,
		Seat1:        generatedSeats[0],
		Seat2:        generatedSeats[1],
		Seat3:        generatedSeats[2],
		CreatedAt:    createdAt,
	}

	err = s.repo.SaveVoucher(&voucher)
	if err != nil {
		return nil, err
	}

	return &res.GenerateResponse{
		Success: true,
		Seats:   generatedSeats,
	}, nil
}
