package main

import (
	"context"
	"fmt"
	"log"
	"net/http"

	"crosio-backend/internal/database/prisma"
	"crosio-backend/internal/database/prisma/db"
)

var client *db.PrismaClient

func main() {
	// Initialize Prisma client
	client = db.NewClient()
	if err := client.Prisma.Connect(); err != nil {
		log.Fatal("Failed to connect to database:", err)
	}
	defer func() {
		if err := client.Prisma.Disconnect(); err != nil {
			log.Fatal("Failed to disconnect from database:", err)
		}
	}()

	log.Println("Connected to database")

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, "Crosio API is running!")
	})

	http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		fmt.Fprintf(w, `{"status": "ok"}`)
	})

	// Example: Get all users
	http.HandleFunc("/users", func(w http.ResponseWriter, r *http.Request) {
		ctx := context.Background()
		users, err := client.User.FindMany().Exec(ctx)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		fmt.Fprintf(w, `{"users": %d}`, len(users))
	})

	port := ":8080"
	log.Printf("Server starting on port %s", port)
	if err := http.ListenAndServe(port, nil); err != nil {
		log.Fatal(err)
	}
}

// Suppress unused import warning
var _ = prisma.Name
