package models

type Combination struct {
	MinRange int
	MaxRange int
	SeatsRow []string
}

var AircraftCombinations = map[string]Combination{
	"ATR": {
		MinRange: 1,
		MaxRange: 18,
		SeatsRow: []string{"A", "C", "D", "F"},
	},
	"Airbus 320": {
		MinRange: 1,
		MaxRange: 32,
		SeatsRow: []string{"A", "B", "C", "D", "E", "F"},
	},
	"Boeing 737 Max": {
		MinRange: 1,
		MaxRange: 32,
		SeatsRow: []string{"A", "B", "C", "D", "E", "F"},
	},
}
