package handlers

type MessageResponse struct {
	Message string `json:"message" example:"user registered successfully"`
	UserID  uint   `json:"user_id" example:"1"`
}

type TokenResponse struct {
	Token string `json:"token" example:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."`
}

type ValidateResponse struct {
	UserID float64 `json:"user_id" example:"1"`
	Email  string  `json:"email" example:"user@example.com"`
}

type ErrorResponse struct {
	Error string `json:"error" example:"invalid credentials"`
}