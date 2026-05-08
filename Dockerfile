# Stage 1: Build
FROM golang:1.22-alpine AS build-stage

WORKDIR /app

COPY go.mod ./
RUN go mod download

COPY . .

RUN CGO_ENABLED=0 GOOS=linux go build -o auth-service ./cmd/main.go

# Stage 2: Run
FROM scratch

COPY --from=build-stage /app/auth-service /auth-service

ENTRYPOINT ["/auth-service"]