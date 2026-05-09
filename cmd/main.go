// @title Auth Service API
// @version 1.0
// @description JWT-based authentication microservice
// @host localhost:8080
// @BasePath /
package main

import (
	"log"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"github.com/mariammahrous23/Microservices-auth/internal/db"
	"github.com/mariammahrous23/Microservices-auth/internal/handlers"
	"github.com/mariammahrous23/Microservices-auth/internal/models"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"

	_ "github.com/mariammahrous23/Microservices-auth/docs"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using environment variables")
	}

	db.Connect()

	if err := db.DB.AutoMigrate(&models.User{}); err != nil {
		log.Fatal("Failed to migrate database:", err)
	}

	r := gin.Default()

	r.POST("/register", handlers.Register)
	r.POST("/login", handlers.Login)
	r.GET("/validate", handlers.Validate)

	// Swagger
	r.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))

	r.Run(":8080")
}