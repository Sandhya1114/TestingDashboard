#!/bin/bash

echo "🚀 RBAC System Setup Script"
echo "============================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✓ Docker and Docker Compose are installed"
echo ""

# Create .env file for backend if it doesn't exist
if [ ! -f backend/.env ]; then
    echo "Creating backend .env file..."
    cp backend/.env.example backend/.env
    echo "✓ Backend .env file created"
fi

echo ""
echo "Starting services with Docker Compose..."
docker-compose up -d

echo ""
echo "Waiting for services to be ready..."
sleep 10

echo ""
echo "Running database migrations..."
docker-compose exec -T backend npx prisma migrate dev --name init

echo ""
echo "Seeding database with initial data..."
docker-compose exec -T backend node prisma/seed.js

echo ""
echo "============================"
echo "✅ Setup Complete!"
echo "============================"
echo ""
echo "Access the application:"
echo "  Frontend: http://localhost:3000"
echo "  Backend:  http://localhost:5000"
echo ""
echo "Test Accounts:"
echo "  superadmin@example.com - password123 (SUPER_ADMIN)"
echo "  admin@example.com      - password123 (ADMIN)"
echo "  user@example.com       - password123 (USER)"
echo "  normal@example.com     - password123 (NORMAL)"
echo ""
echo "Useful commands:"
echo "  View logs:        docker-compose logs -f"
echo "  Stop services:    docker-compose down"
echo "  Restart services: docker-compose restart"
echo ""
