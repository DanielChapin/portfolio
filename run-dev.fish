#!/bin/fish

echo "localhost:8080 - traefik dashboard"
echo "localhost:80   - insecure gateway"
echo "localhost:443  - (locally) secure instance"

docker compose -f docker-compose.yml -f docker-compose.dev.yml --env-file .env.dev up --build
