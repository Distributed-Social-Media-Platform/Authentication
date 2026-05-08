package main

import (
	"log"
	"os"
	"github.com/mariammahrous23/Microservices-auth/internal/db"
	"github.com/joho/godotenv"
)

func main() {
	// Load .env file
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using environment variables")
	}

	// Connect to database
	db.Connect()

	log.Println("Auth service starting on port", os.Getenv("PORT"))
}