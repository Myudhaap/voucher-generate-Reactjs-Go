package config

import (
	"database/sql"
	"fmt"
	"log"

	_ "github.com/mattn/go-sqlite3"
)

var db *sql.DB

func ConnectDB() {
	var err error
	db, err = sql.Open("sqlite3", "./vouchers.db")
	if err != nil {
		log.Fatal("Failed to open database:", err)
	}

	ddlSql := `
		CREATE TABLE IF NOT EXISTS vouchers (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			crew_name TEXT NOT NULL,
			crew_id TEXT NOT NULL,
			flight_number TEXT NOT NULL,
			flight_date TEXT NOT NULL,
			aircraft_type TEXT NOT NULL,
			seat1 TEXT NOT NULL,
			seat2 TEXT NOT NULL,
			seat3 TEXT NOT NULL,
			created_at TEXT NOT NULL
		);
	`

	_, err = db.Exec(ddlSql)
	if err != nil {
		log.Fatal("Failed to create table:", err)
	}
	fmt.Println("Connection success...")
}
