# Auth Service

A JWT-based authentication microservice built with Go, Gin, and PostgreSQL.

## Endpoints

| Method | Endpoint    | Auth Required | Description                        |
|--------|-------------|---------------|------------------------------------|
| POST   | /register   | No            | Register a new user                |
| POST   | /login      | No            | Login and receive a JWT token      |
| GET    | /validate   | Yes           | Validate a JWT (used by services)  |

## Tech Stack

- **Language:** Go 1.22
- **Framework:** Gin
- **Database:** PostgreSQL (AWS RDS)
- **Auth:** JWT (golang-jwt/jwt)
- **ORM:** GORM

## Local Setup

1. Clone the repo
```bash
git clone https://github.com/mariammahrous23/Microservices-auth.git
cd Microservices-auth
```

2. Create a `.env` file
```env
DB_HOST=your-rds-endpoint
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your-password
DB_NAME=postgres
JWT_SECRET=your-secret-key
PORT=8080
```

3. Run the service
```bash
go run cmd/main.go
```

## API Usage

### Register
```bash
curl -X POST http://localhost:8080/register \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "123456"}'
```

### Login
```bash
curl -X POST http://localhost:8080/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "123456"}'
```

### Validate
```bash
curl -X GET http://localhost:8080/validate \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Infrastructure

- **Container Registry:** AWS ECR
- **Database:** AWS RDS PostgreSQL
- **Orchestration:** AWS EKS (2 replicas)
- **CI/CD:** GitHub Actions — builds and pushes Docker image to ECR on every push to main

## CI/CD Pipeline

On push to `main`:
1. Build Docker image
2. Push to Amazon ECR tagged with commit SHA