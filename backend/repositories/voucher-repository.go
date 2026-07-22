package repositories

import (
	"backend/data/models"
	"database/sql"
)

type VoucherRepository interface {
	CheckExists(flightNumber, flightDate string) (bool, error)
	GetOccupiedSeats(flightNumber, flightDate string) (map[string]bool, error)
	SaveVoucher(voucher *models.Voucher) error
}

type voucherRepository struct {
	db *sql.DB
}

func NewVoucherRepository(db *sql.DB) VoucherRepository {
	return &voucherRepository{db: db}
}

func (r *voucherRepository) CheckExists(flightNumber, flightDate string) (bool, error) {
	query := `SELECT EXISTS(SELECT 1 FROM vouchers WHERE flight_number = ? AND flight_date = ?)`
	var exists bool
	err := r.db.QueryRow(query, flightNumber, flightDate).Scan(&exists)
	return exists, err
}

func (r *voucherRepository) GetOccupiedSeats(flightNumber, flightDate string) (map[string]bool, error) {
	query := `SELECT seat1, seat2, seat3 FROM vouchers WHERE flight_number = ? AND flight_date = ?`
	rows, err := r.db.Query(query, flightNumber, flightDate)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	occupied := make(map[string]bool)
	for rows.Next() {
		var s1, s2, s3 string
		if err := rows.Scan(&s1, &s2, &s3); err != nil {
			return nil, err
		}
		occupied[s1] = true
		occupied[s2] = true
		occupied[s3] = true
	}

	return occupied, nil
}

func (r *voucherRepository) SaveVoucher(voucher *models.Voucher) error {
	query := `
	INSERT INTO vouchers (
		crew_name, crew_id, flight_number, flight_date, 
		aircraft_type, seat1, seat2, seat3, created_at
	) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`

	_, err := r.db.Exec(query, voucher.CrewName, voucher.CrewID, voucher.FlightNumber, voucher.FlightDate, voucher.AircraftType, voucher.Seat1, voucher.Seat2, voucher.Seat3, voucher.CreatedAt)
	return err
}
