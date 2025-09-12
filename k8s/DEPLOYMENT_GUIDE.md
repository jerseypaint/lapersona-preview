# PERSONA Fashion Platform - Kubernetes Deployment Guide

## 🎯 Overview

This guide provides step-by-step instructions for deploying the PERSONA Fashion Platform to Kubernetes clusters on major cloud providers (GKE, EKS, AKS) and self-managed clusters.

## 📋 Prerequisites

### Required Tools

```bash
# Check versions
kubectl version --client
kustomize version
helm version
docker version

# Minimum versions required
# kubectl: v1.25+
# kustomize: v4.5+
# helm: v3.10+
# docker: v20.10+
```

### Cloud CLI Tools (choose based on your provider)

```bash
# AWS
aws --version
eksctl version

# Google Cloud
gcloud version

# Azure
az version
```

## 🏗️ Step 1: Build and Push Docker Image

### Build the Image

```bash
# From project root
docker build -t persona-fashion:latest .

# Tag for your registry
docker tag persona-fashion:latest gcr.io/your-project/persona-fashion:v1.0.0
```

### Push to Container Registry

#### Google Container Registry (GCR)
```bash
# Authenticate
gcloud auth configure-docker

# Push
docker push gcr.io/your-project/persona-fashion:v1.0.0
```

#### Amazon Elastic Container Registry (ECR)
```bash
# Create repository
aws ecr create-repository --repository-name persona-fashion

# Get login token
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin 123456789.dkr.ecr.us-east-1.amazonaws.com

# Tag and push
docker tag persona-fashion:latest 123456789.dkr.ecr.us-east-1.amazonaws.com/persona-fashion:v1.0.0
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/persona-fashion:v1.0.0
```

#### Azure Container Registry (ACR)
```bash
# Create registry
az acr create --resource-group myResourceGroup --name personafashion --sku Basic

# Login
az acr login --name personafashion

# Tag and push
docker tag persona-fashion:latest personafashion.azurecr.io/persona-fashion:v1.0.0
docker push personafashion.azurecr.io/persona-fashion:v1.0.0
```

## 🌐 Step 2: Create Kubernetes Cluster

### Google Kubernetes Engine (GKE)

```bash
# Create cluster
gcloud container clusters create persona-fashion-cluster \
  --zone us-central1-a \
  --num-nodes 3 \
  --node-type n2-standard-4 \
  --enable-autoscaling \
  --min-nodes 3 \
  --max-nodes 10 \
  --enable-autorepair \
  --enable-autoupgrade \
  --enable-stackdriver-kubernetes \
  --addons HorizontalPodAutoscaling,HttpLoadBalancing,GcePersistentDiskCsiDriver

# Get credentials
gcloud container clusters get-credentials persona-fashion-cluster --zone us-central1-a
```

### Amazon Elastic Kubernetes Service (EKS)

```bash
# Create cluster with eksctl
eksctl create cluster \
  --name persona-fashion-cluster \
  --region us-east-1 \
  --nodegroup-name standard-workers \
  --node-type t3.large \
  --nodes 3 \
  --nodes-min 3 \
  --nodes-max 10 \
  --managed \
  --alb-ingress-access

# Update kubeconfig
aws eks update-kubeconfig --region us-east-1 --name persona-fashion-cluster
```

### Azure Kubernetes Service (AKS)

```bash
# Create resource group
az group create --name PersonaFashionRG --location eastus

# Create AKS cluster
az aks create \
  --resource-group PersonaFashionRG \
  --name persona-fashion-cluster \
  --node-count 3 \
  --node-vm-size Standard_D4s_v3 \
  --enable-cluster-autoscaler \
  --min-count 3 \
  --max-count 10 \
  --enable-addons monitoring \
  --generate-ssh-keys

# Get credentials
az aks get-credentials --resource-group PersonaFashionRG --name persona-fashion-cluster
```

## 📦 Step 3: Install Ingress Controller

### NGINX Ingress Controller

```bash
# Install with Helm
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx
helm repo update

helm install ingress-nginx ingress-nginx/ingress-nginx \
  --namespace ingress-nginx \
  --create-namespace \
  --set controller.service.type=LoadBalancer \
  --set controller.metrics.enabled=true \
  --set controller.podAnnotations."prometheus\.io/scrape"=true \
  --set controller.podAnnotations."prometheus\.io/port"=10254

# Wait for external IP
kubectl get svc -n ingress-nginx ingress-nginx-controller -w
```

### Cloud-specific Ingress

#### AWS Load Balancer Controller
```bash
# Install AWS Load Balancer Controller
eksctl utils associate-iam-oidc-provider --cluster persona-fashion-cluster --approve

curl -o iam_policy.json https://raw.githubusercontent.com/kubernetes-sigs/aws-load-balancer-controller/v2.4.4/docs/install/iam_policy.json

aws iam create-policy \
  --policy-name AWSLoadBalancerControllerIAMPolicy \
  --policy-document file://iam_policy.json

eksctl create iamserviceaccount \
  --cluster=persona-fashion-cluster \
  --namespace=kube-system \
  --name=aws-load-balancer-controller \
  --attach-policy-arn=arn:aws:iam::123456789:policy/AWSLoadBalancerControllerIAMPolicy \
  --override-existing-serviceaccounts \
  --approve

helm install aws-load-balancer-controller eks/aws-load-balancer-controller \
  -n kube-system \
  --set clusterName=persona-fashion-cluster \
  --set serviceAccount.create=false \
  --set serviceAccount.name=aws-load-balancer-controller
```

## 🔒 Step 4: Set Up External Services

### PostgreSQL (Neon)

1. Create a Neon account at https://neon.tech
2. Create a new project and database
3. Copy the connection string

```bash
# Example connection string
postgresql://user:password@ep-xyz.us-east-1.aws.neon.tech/persona_fashion?sslmode=require
```

### Redis (Upstash)

1. Create an Upstash account at https://upstash.com
2. Create a new Redis database
3. Copy the connection details

```bash
# Example Redis URL
redis://default:password@usw2-redis.upstash.io:37821
```

### Object Storage

#### Google Cloud Storage
```bash
# Create bucket
gsutil mb gs://persona-fashion-assets

# Create service account
gcloud iam service-accounts create persona-fashion-gcs

# Grant permissions
gsutil iam ch serviceAccount:persona-fashion-gcs@project.iam.gserviceaccount.com:objectAdmin gs://persona-fashion-assets

# Create key
gcloud iam service-accounts keys create gcs-key.json --iam-account=persona-fashion-gcs@project.iam.gserviceaccount.com
```

#### AWS S3
```bash
# Create bucket
aws s3 mb s3://persona-fashion-assets

# Create IAM user and policy
aws iam create-user --user-name persona-fashion-s3
aws iam create-access-key --user-name persona-fashion-s3
```

## 🔐 Step 5: Configure Secrets

### Create Secrets File

Create `secrets.env`:

```env
# Database
DATABASE_URL=postgresql://user:password@ep-xyz.us-east-1.aws.neon.tech/persona_fashion?sslmode=require
POSTGRES_USER=user
POSTGRES_PASSWORD=password

# Redis
REDIS_URL=redis://default:password@usw2-redis.upstash.io:37821
UPSTASH_REDIS_REST_URL=https://usw2-redis.upstash.io
UPSTASH_REDIS_REST_TOKEN=token

# API Keys
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
SENDGRID_API_KEY=SG...

# Google Cloud Storage
GOOGLE_CLOUD_PROJECT=your-project
GOOGLE_CLOUD_BUCKET=persona-fashion-assets
GCS_SERVICE_ACCOUNT={"type":"service_account",...}

# Session
SESSION_SECRET=your-random-session-secret-here

# Monitoring
SENTRY_DSN=https://...@sentry.io/...
```

### Create Kubernetes Secret

```bash
# Create namespace
kubectl create namespace persona-fashion

# Create secret
kubectl create secret generic persona-secrets \
  --from-env-file=secrets.env \
  --namespace=persona-fashion
```

## 🚀 Step 6: Deploy Application

### Update Image Reference

Edit `k8s/overlays/production/kustomization.yaml`:

```yaml
images:
  - name: persona-fashion
    newName: gcr.io/your-project/persona-fashion  # Update with your registry
    newTag: v1.0.0
```

### Deploy with Kustomize

```bash
# Dry run to verify
kubectl apply -k k8s/overlays/production --dry-run=client

# Deploy
kubectl apply -k k8s/overlays/production

# Watch rollout
kubectl rollout status deployment/persona-fashion -n persona-fashion
```

### Or Deploy with Helm

```bash
# Install
helm install persona-fashion ./helm/persona-fashion \
  --namespace persona-fashion \
  --values helm/persona-fashion/values-production.yaml \
  --set image.repository=gcr.io/your-project/persona-fashion \
  --set image.tag=v1.0.0
```

## 🔍 Step 7: Configure DNS

### Get Load Balancer IP

```bash
# Get ingress external IP
kubectl get ingress persona-fashion -n persona-fashion

# Or get service IP if using LoadBalancer service
kubectl get svc -n ingress-nginx ingress-nginx-controller
```

### Configure DNS Records

Add these records to your DNS provider:

```
A     persona.fashion         -> <LOAD_BALANCER_IP>
A     www.persona.fashion     -> <LOAD_BALANCER_IP>
A     api.persona.fashion     -> <LOAD_BALANCER_IP>
```

Or use CNAME if you have a hostname:

```
CNAME persona.fashion         -> <LOAD_BALANCER_HOSTNAME>
CNAME www.persona.fashion     -> <LOAD_BALANCER_HOSTNAME>
CNAME api.persona.fashion     -> <LOAD_BALANCER_HOSTNAME>
```

## ✅ Step 8: Verify Deployment

### Check Pod Status

```bash
# Check all resources
kubectl get all -n persona-fashion

# Check pod logs
kubectl logs -f deployment/persona-fashion -n persona-fashion

# Check HPA
kubectl get hpa -n persona-fashion

# Check ingress
kubectl describe ingress persona-fashion -n persona-fashion
```

### Test Application

```bash
# Port forward for local testing
kubectl port-forward svc/persona-fashion 5000:80 -n persona-fashion

# Test locally
curl http://localhost:5000/api/health

# Test through ingress (after DNS is configured)
curl https://persona.fashion/api/health
```

### Run Health Checks

```bash
# Readiness check
curl https://api.persona.fashion/api/ready

# Liveness check
curl https://api.persona.fashion/api/health

# Metrics endpoint
curl https://api.persona.fashion/metrics
```

## 📊 Step 9: Set Up Monitoring (Optional)

### Install Prometheus & Grafana

```bash
# Add Prometheus Helm repo
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update

# Install kube-prometheus-stack
helm install monitoring prometheus-community/kube-prometheus-stack \
  --namespace monitoring \
  --create-namespace \
  --set prometheus.prometheusSpec.serviceMonitorSelectorNilUsesHelmValues=false \
  --set grafana.adminPassword=admin
```

### Access Grafana

```bash
# Port forward Grafana
kubectl port-forward -n monitoring svc/monitoring-grafana 3000:80

# Access at http://localhost:3000
# Username: admin
# Password: admin
```

## 🔄 Step 10: Set Up CI/CD (Optional)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Kubernetes

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Build and Push Docker Image
        env:
          DOCKER_REGISTRY: gcr.io
          GCP_PROJECT: ${{ secrets.GCP_PROJECT }}
        run: |
          echo "${{ secrets.GCP_SA_KEY }}" | docker login -u _json_key --password-stdin https://gcr.io
          docker build -t $DOCKER_REGISTRY/$GCP_PROJECT/persona-fashion:${{ github.sha }} .
          docker push $DOCKER_REGISTRY/$GCP_PROJECT/persona-fashion:${{ github.sha }}
      
      - name: Deploy to Kubernetes
        env:
          KUBE_CONFIG: ${{ secrets.KUBE_CONFIG }}
        run: |
          echo "$KUBE_CONFIG" | base64 -d > kubeconfig
          export KUBECONFIG=kubeconfig
          kubectl set image deployment/persona-fashion persona-fashion=$DOCKER_REGISTRY/$GCP_PROJECT/persona-fashion:${{ github.sha }} -n persona-fashion
          kubectl rollout status deployment/persona-fashion -n persona-fashion
```

## 🧹 Cleanup

To remove the deployment:

```bash
# Remove application
kubectl delete -k k8s/overlays/production

# Or with Helm
helm uninstall persona-fashion -n persona-fashion

# Delete namespace
kubectl delete namespace persona-fashion

# Delete cluster (if needed)
# GKE
gcloud container clusters delete persona-fashion-cluster --zone us-central1-a

# EKS
eksctl delete cluster --name persona-fashion-cluster --region us-east-1

# AKS
az aks delete --resource-group PersonaFashionRG --name persona-fashion-cluster
```

## 📈 Performance Tuning

### Database Connections

Adjust based on load:

```yaml
# In configmap
MAX_CONNECTIONS: "10000"  # Total connections
POOL_SIZE: "50"           # Connection pool size
```

### Resource Allocation

Monitor and adjust:

```bash
# View resource usage
kubectl top pods -n persona-fashion
kubectl top nodes

# Adjust in values or kustomization
resources:
  requests:
    cpu: 1000m
    memory: 1Gi
  limits:
    cpu: 2000m
    memory: 2Gi
```

### Scaling Parameters

Fine-tune HPA:

```yaml
# Adjust in hpa.yaml
metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 50  # Lower for faster scaling
```

## 🆘 Troubleshooting

### Pod Issues

```bash
# Describe pod for events
kubectl describe pod <pod-name> -n persona-fashion

# Check previous logs if crashing
kubectl logs <pod-name> -n persona-fashion --previous

# Execute into pod
kubectl exec -it <pod-name> -n persona-fashion -- /bin/sh
```

### Database Connection

```bash
# Test from pod
kubectl run -it --rm debug --image=postgres:15 --restart=Never -- \
  psql "$DATABASE_URL" -c "SELECT 1"
```

### Ingress Issues

```bash
# Check ingress controller logs
kubectl logs -n ingress-nginx deployment/ingress-nginx-controller

# Check endpoints
kubectl get endpoints -n persona-fashion
```

---

**Last Updated**: January 2025
**Version**: 1.0.0
**Support**: devops@persona.fashion