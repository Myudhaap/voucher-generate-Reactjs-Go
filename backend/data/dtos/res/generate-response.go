package res

type GenerateResponse struct {
	Success bool     `json:"success"`
	Seats   []string `json:"seats"`
}
