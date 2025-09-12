# Docker Documentation for PERSONA Fashion Platform

## Overview
This document provides comprehensive instructions for building, running, and deploying the PERSONA Fashion Platform using Docker.

## Prerequisites
- Docker Engine 20.10+ installed
- Docker Compose 2.0+ installed
- At least 4GB of available RAM
- 10GB of free disk space

## Quick Start

### 1. Clone the repository
```bash
git clone <repository-url>
cd persona-fashion-platform
```

### 2. Set up environment variables
Create a `.env` file in the project root:
```bash
cp .env.example .env
# Edit .env with your configuration
```

### 3. Build and run with Docker Compose (Development)
```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build

# View logs
docker-compose logs -f app

# Stop all services
docker-compose down

# Stop and remove volumes (clean slate)
docker-compose down -v
```

## Production Deployment

### Building the Production Image

#### Using Docker CLI:
```bash
# Build the production image
docker build -t persona-fashion:latest .

# Build with specific version tag
docker build -t persona-fashion:v1.0.0 .

# Build with build arguments
docker build \
  --build-arg NODE_ENV=production \
  -t persona-fashion:latest .
```

#### Multi-platform build (for different architectures):
```bash
# Build for multiple platforms
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t persona-fashion:latest \
  --push .
```

### Running the Production Container

#### Minimal configuration:
```bash
docker run -d \
  --name persona-app \
  -p 5000:5000 \
  -e DATABASE_URL="postgresql://user:pass@host:5432/db" \
  -e NODE_ENV=production \
  persona-fashion:latest
```

#### Full configuration with all environment variables:
```bash
docker run -d \
  --name persona-app \
  --restart unless-stopped \
  -p 5000:5000 \
  -e NODE_ENV=production \
  -e DATABASE_URL="${DATABASE_URL}" \
  -e REDIS_URL="${REDIS_URL}" \
  -e SESSION_SECRET="${SESSION_SECRET}" \
  -e OPENAI_API_KEY="${OPENAI_API_KEY}" \
  -e ANTHROPIC_API_KEY="${ANTHROPIC_API_KEY}" \
  -e STRIPE_SECRET_KEY="${STRIPE_SECRET_KEY}" \
  -e STRIPE_PUBLISHABLE_KEY="${STRIPE_PUBLISHABLE_KEY}" \
  -e SENDGRID_API_KEY="${SENDGRID_API_KEY}" \
  -e SENTRY_DSN="${SENTRY_DSN}" \
  -e GOOGLE_CLIENT_ID="${GOOGLE_CLIENT_ID}" \
  -e GOOGLE_CLIENT_SECRET="${GOOGLE_CLIENT_SECRET}" \
  --memory="2g" \
  --cpus="2" \
  persona-fashion:latest
```

### Using Docker Compose in Production
```bash
# Use the production compose file
docker-compose -f docker-compose.production.yml up -d

# Scale the application
docker-compose -f docker-compose.production.yml up -d --scale app=3

# Update to latest image
docker-compose -f docker-compose.production.yml pull
docker-compose -f docker-compose.production.yml up -d
```

## Container Management

### Health Checks
```bash
# Check container health status
docker inspect --format='{{.State.Health.Status}}' persona-app

# View health check logs
docker inspect --format='{{range .State.Health.Log}}{{.Output}}{{end}}' persona-app
```

### Monitoring and Logs
```bash
# View container logs
docker logs persona-app

# Follow logs in real-time
docker logs -f persona-app

# View last 100 lines
docker logs --tail 100 persona-app

# View logs with timestamps
docker logs -t persona-app
```

### Resource Management
```bash
# Check resource usage
docker stats persona-app

# Update memory limits
docker update --memory="3g" --memory-swap="4g" persona-app

# Update CPU limits
docker update --cpus="4" persona-app
```

## Database Management

### Running Migrations
```bash
# Execute database push in running container
docker exec persona-app npm run db:push

# Force push (with data loss warning)
docker exec persona-app npm run db:push -- --force
```

### Database Backup (if using local PostgreSQL)
```bash
# Backup database
docker exec persona-postgres pg_dump -U persona persona_fashion > backup.sql

# Restore database
docker exec -i persona-postgres psql -U persona persona_fashion < backup.sql
```

## Development Workflow

### Hot Reload in Development
The development docker-compose setup includes volume mounts for hot reload:
```yaml
volumes:
  - ./client:/app/client:ro
  - ./server:/app/server:ro
  - ./shared:/app/shared:ro
```

### Accessing Development Tools
```bash
# Access pgAdmin (if enabled)
docker-compose --profile tools up -d
# Open http://localhost:5050

# Access Redis CLI
docker exec -it persona-redis redis-cli

# Access PostgreSQL CLI
docker exec -it persona-postgres psql -U persona -d persona_fashion
```

### Debugging
```bash
# Access container shell
docker exec -it persona-app sh

# Run commands inside container
docker exec persona-app node -v
docker exec persona-app npm list

# Copy files from container
docker cp persona-app:/app/logs ./logs-backup
```

## Security Best Practices

1. **Never commit .env files** with real credentials
2. **Use Docker secrets** for sensitive data in production:
   ```bash
   # Create secrets
   echo "your-secret" | docker secret create db_password -
   echo "your-key" | docker secret create stripe_key -
   ```

3. **Scan images for vulnerabilities**:
   ```bash
   # Using Docker Scout
   docker scout cves persona-fashion:latest
   
   # Using Trivy
   trivy image persona-fashion:latest
   ```

4. **Run as non-root user** (already configured in Dockerfile)

5. **Use read-only filesystem** where possible:
   ```bash
   docker run --read-only \
     --tmpfs /tmp \
     persona-fashion:latest
   ```

## Optimization Tips

### Image Size Optimization
```bash
# Check image size
docker images persona-fashion

# Analyze image layers
docker history persona-fashion:latest

# Remove unused images
docker image prune -a
```

### Build Cache Optimization
```bash
# Build with cache mount (BuildKit)
DOCKER_BUILDKIT=1 docker build \
  --cache-from persona-fashion:latest \
  -t persona-fashion:latest .

# Clear build cache
docker builder prune
```

### Network Optimization
```bash
# Create custom network
docker network create --driver bridge persona-net

# Run with custom network
docker run --network persona-net persona-fashion:latest
```

## Troubleshooting

### Common Issues

1. **Port already in use**:
   ```bash
   # Find process using port 5000
   lsof -i :5000
   # Or change port mapping
   docker run -p 5001:5000 persona-fashion:latest
   ```

2. **Out of memory**:
   ```bash
   # Increase Docker memory limit
   # On Mac/Windows: Docker Desktop > Preferences > Resources
   # On Linux: Update /etc/docker/daemon.json
   ```

3. **Build failures**:
   ```bash
   # Clean build without cache
   docker build --no-cache -t persona-fashion:latest .
   
   # Verbose build output
   docker build --progress=plain -t persona-fashion:latest .
   ```

4. **Container won't start**:
   ```bash
   # Check logs
   docker logs persona-app
   
   # Run interactively for debugging
   docker run -it --entrypoint sh persona-fashion:latest
   ```

## CI/CD Integration

### GitHub Actions Example
```yaml
name: Build and Push Docker Image

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v2
      
      - name: Login to Docker Hub
        uses: docker/login-action@v2
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_TOKEN }}
      
      - name: Build and push
        uses: docker/build-push-action@v4
        with:
          context: .
          push: true
          tags: |
            yourusername/persona-fashion:latest
            yourusername/persona-fashion:${{ github.sha }}
          cache-from: type=registry,ref=yourusername/persona-fashion:buildcache
          cache-to: type=registry,ref=yourusername/persona-fashion:buildcache,mode=max
```

## Deployment Options

### 1. Docker Swarm
```bash
# Initialize swarm
docker swarm init

# Deploy stack
docker stack deploy -c docker-compose.production.yml persona

# Scale service
docker service scale persona_app=5
```

### 2. Kubernetes
```bash
# Create deployment
kubectl create deployment persona-app --image=persona-fashion:latest

# Expose service
kubectl expose deployment persona-app --port=5000 --type=LoadBalancer

# Scale deployment
kubectl scale deployment persona-app --replicas=3
```

### 3. Cloud Platforms

#### AWS ECS
```bash
# Push to ECR
aws ecr get-login-password | docker login --username AWS --password-stdin $ECR_REGISTRY
docker tag persona-fashion:latest $ECR_REGISTRY/persona-fashion:latest
docker push $ECR_REGISTRY/persona-fashion:latest
```

#### Google Cloud Run
```bash
# Push to GCR
docker tag persona-fashion:latest gcr.io/$PROJECT_ID/persona-fashion:latest
docker push gcr.io/$PROJECT_ID/persona-fashion:latest

# Deploy
gcloud run deploy persona-app --image gcr.io/$PROJECT_ID/persona-fashion:latest
```

#### Azure Container Instances
```bash
# Push to ACR
az acr build --registry $ACR_NAME --image persona-fashion:latest .

# Deploy
az container create --resource-group myResourceGroup \
  --name persona-app \
  --image $ACR_NAME.azurecr.io/persona-fashion:latest
```

## Performance Monitoring

### Using Docker Stats
```bash
# Monitor all containers
docker stats

# Monitor specific container
docker stats persona-app

# Export stats to file
docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}" > stats.txt
```

### Integration with Monitoring Tools
- **Prometheus**: Metrics endpoint exposed at `/metrics`
- **Grafana**: Pre-configured dashboards available
- **Datadog**: Use Datadog agent container
- **New Relic**: Configure with NEW_RELIC_LICENSE_KEY

## Backup and Recovery

### Full System Backup
```bash
# Stop containers
docker-compose down

# Backup volumes
docker run --rm -v persona_postgres_data:/data -v $(pwd):/backup alpine tar czf /backup/postgres-backup.tar.gz /data
docker run --rm -v persona_redis_data:/data -v $(pwd):/backup alpine tar czf /backup/redis-backup.tar.gz /data

# Backup images
docker save persona-fashion:latest | gzip > persona-fashion-image.tar.gz
```

### Restore from Backup
```bash
# Restore volumes
docker run --rm -v persona_postgres_data:/data -v $(pwd):/backup alpine tar xzf /backup/postgres-backup.tar.gz -C /
docker run --rm -v persona_redis_data:/data -v $(pwd):/backup alpine tar xzf /backup/redis-backup.tar.gz -C /

# Load image
docker load < persona-fashion-image.tar.gz

# Start services
docker-compose up -d
```

## Version Management

### Tagging Strategy
```bash
# Semantic versioning
docker tag persona-fashion:latest persona-fashion:1.0.0
docker tag persona-fashion:latest persona-fashion:1.0
docker tag persona-fashion:latest persona-fashion:1

# Date-based tagging
docker tag persona-fashion:latest persona-fashion:$(date +%Y%m%d)

# Git commit hash
docker tag persona-fashion:latest persona-fashion:$(git rev-parse --short HEAD)
```

### Rolling Updates
```bash
# Update to new version
docker service update --image persona-fashion:v1.1.0 persona_app

# Rollback if needed
docker service rollback persona_app
```

## Support and Resources

- **Documentation**: This file and inline code comments
- **Issues**: Report bugs via GitHub Issues
- **Docker Hub**: https://hub.docker.com/_/node
- **Best Practices**: https://docs.docker.com/develop/dev-best-practices/

## License
See LICENSE file in the repository root.