# PERSONA Fashion Platform - Kubernetes Deployment

This directory contains production-ready Kubernetes manifests for deploying the PERSONA Fashion Platform. The deployment is designed to handle 10,000+ concurrent users with high availability and auto-scaling capabilities.

## 📁 Directory Structure

```
k8s/
├── base/                       # Base Kubernetes manifests
│   ├── namespace.yaml         # Namespace definition
│   ├── serviceaccount.yaml   # Service account and RBAC
│   ├── configmap.yaml        # Application configuration
│   ├── secret.yaml           # Secret template (DO NOT commit actual secrets)
│   ├── deployment.yaml       # Main application deployment
│   ├── service.yaml          # ClusterIP services
│   ├── ingress.yaml          # Ingress configuration
│   ├── hpa.yaml              # Horizontal Pod Autoscaler
│   ├── pdb.yaml              # Pod Disruption Budget
│   ├── networkpolicy.yaml   # Network security policies
│   ├── kustomization.yaml   # Kustomize base configuration
│   ├── configs/              # Environment configuration files
│   ├── secrets/              # Secret templates
│   └── patches/              # Base patches
├── overlays/
│   ├── staging/              # Staging environment customizations
│   └── production/           # Production environment customizations
└── README.md                 # This file
```

## 🚀 Quick Start

### Prerequisites

1. **Kubernetes Cluster**: Version 1.25+ (GKE, EKS, AKS, or self-managed)
2. **kubectl**: Latest version configured to access your cluster
3. **Kustomize**: Version 4.5+ (or kubectl with built-in kustomize)
4. **External Services**:
   - PostgreSQL database (Neon or compatible)
   - Redis cache (Upstash or managed Redis)
   - Object storage (GCS, S3, or compatible)

### Deploy with Kustomize

#### Staging Deployment

```bash
# Preview the manifests
kubectl kustomize k8s/overlays/staging

# Apply to cluster
kubectl apply -k k8s/overlays/staging

# Or use kubectl with built-in kustomize
kubectl apply --kustomize k8s/overlays/staging
```

#### Production Deployment

```bash
# First, create secrets (see Secret Management section)
kubectl create secret generic persona-secrets \
  --from-env-file=secrets.env \
  --namespace=persona-fashion

# Preview the manifests
kubectl kustomize k8s/overlays/production

# Apply to cluster
kubectl apply -k k8s/overlays/production

# Watch the rollout
kubectl rollout status deployment/persona-fashion -n persona-fashion
```

### Deploy with Helm

See [Helm Deployment Guide](../helm/persona-fashion/README.md) for Helm-based deployment.

## 🔐 Secret Management

### Creating Secrets

**NEVER commit actual secrets to version control!** Use one of these methods:

#### Method 1: kubectl create secret

```bash
kubectl create secret generic persona-secrets \
  --from-literal=DATABASE_URL='postgresql://user:pass@host:5432/db?sslmode=require' \
  --from-literal=REDIS_URL='redis://default:pass@redis.upstash.com:6379' \
  --from-literal=OPENAI_API_KEY='sk-...' \
  --from-literal=STRIPE_SECRET_KEY='sk_live_...' \
  --namespace=persona-fashion
```

#### Method 2: Using env file

Create a `secrets.env` file (add to .gitignore):

```env
DATABASE_URL=postgresql://user:pass@host:5432/db?sslmode=require
REDIS_URL=redis://default:pass@redis.upstash.com:6379
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
STRIPE_SECRET_KEY=sk_live_...
# ... other secrets
```

Then create the secret:

```bash
kubectl create secret generic persona-secrets \
  --from-env-file=secrets.env \
  --namespace=persona-fashion
```

#### Method 3: External Secret Management

For production, use external secret management:

- **AWS Secrets Manager** with External Secrets Operator
- **Google Secret Manager** with Workload Identity
- **Azure Key Vault** with AAD Pod Identity
- **HashiCorp Vault** with Vault Agent
- **Sealed Secrets** with Bitnami Sealed Secrets Controller

## 🏗️ Architecture

### Resource Configuration

| Environment | Replicas | CPU Request | CPU Limit | Memory Request | Memory Limit |
|------------|----------|-------------|-----------|----------------|--------------|
| Staging    | 2        | 100m        | 250m      | 128Mi          | 256Mi        |
| Production | 5        | 500m        | 1000m     | 512Mi          | 1Gi          |

### Auto-scaling Configuration

- **HPA (Horizontal Pod Autoscaler)**:
  - CPU threshold: 60%
  - Memory threshold: 70%
  - Min replicas: 3 (staging: 1)
  - Max replicas: 10 (staging: 5, production: 20)

- **VPA (Vertical Pod Autoscaler)** (optional):
  - Min allowed: CPU 100m, Memory 128Mi
  - Max allowed: CPU 2, Memory 2Gi

### High Availability

- **Pod Disruption Budget**: Ensures minimum 1 pod unavailable (production: 3 available)
- **Anti-affinity rules**: Distributes pods across nodes and zones
- **Topology spread constraints**: Even distribution across availability zones
- **Rolling update strategy**: MaxSurge: 2, MaxUnavailable: 1

## 📊 Monitoring & Observability

### Prometheus Metrics

The deployment includes Prometheus annotations for automatic metric scraping:

```yaml
prometheus.io/scrape: "true"
prometheus.io/port: "9090"
prometheus.io/path: "/metrics"
```

### Logging

Optional Fluent Bit sidecar for log aggregation (enable in production):

```bash
# Enable logging sidecar
kubectl set env deployment/persona-fashion \
  ENABLE_LOGGING_SIDECAR=true \
  -n persona-fashion
```

### Service Mesh Integration

Compatible with:
- **Istio**: Automatic sidecar injection with annotations
- **Linkerd**: Automatic proxy injection with annotations
- **AWS App Mesh**: Virtual node configuration included

## 🌐 Ingress Configuration

### NGINX Ingress Controller

Default configuration uses NGINX Ingress with:
- SSL/TLS termination
- WebSocket support
- Rate limiting
- CORS configuration
- Security headers
- ModSecurity WAF (production)

### Cloud-specific Load Balancers

#### AWS (ALB)
```bash
# Uncomment AWS ALB annotations in ingress.yaml
kubectl annotate ingress persona-fashion \
  alb.ingress.kubernetes.io/scheme=internet-facing \
  -n persona-fashion
```

#### GCP (GCE)
```bash
# Uncomment GCP annotations in ingress.yaml
kubectl annotate ingress persona-fashion \
  kubernetes.io/ingress.class=gce \
  -n persona-fashion
```

#### Azure (Application Gateway)
```bash
# Uncomment Azure annotations in ingress.yaml
kubectl annotate ingress persona-fashion \
  kubernetes.io/ingress.class=azure/application-gateway \
  -n persona-fashion
```

## 🔒 Security

### Network Policies

Network policies restrict traffic:
- Ingress: Only from Ingress controller and monitoring
- Egress: DNS, HTTPS, Database, and Redis only

### RBAC

Service account with minimal required permissions:
- Read access to endpoints, pods, services
- No write permissions to cluster resources

### Security Best Practices

- ✅ Non-root containers (UID 1001)
- ✅ Read-only root filesystem
- ✅ No privilege escalation
- ✅ Security contexts enforced
- ✅ Network policies enabled
- ✅ Secret rotation support
- ✅ Pod Security Standards compliant

## 📦 Deployment Commands

### Common Operations

```bash
# Check deployment status
kubectl get all -n persona-fashion

# View logs
kubectl logs -f deployment/persona-fashion -n persona-fashion

# Scale manually
kubectl scale deployment/persona-fashion --replicas=10 -n persona-fashion

# Update image
kubectl set image deployment/persona-fashion \
  persona-fashion=gcr.io/persona-fashion/app:v1.1.0 \
  -n persona-fashion

# Rollback
kubectl rollout undo deployment/persona-fashion -n persona-fashion

# Port forward for testing
kubectl port-forward svc/persona-fashion 5000:80 -n persona-fashion

# Execute into pod
kubectl exec -it deployment/persona-fashion -n persona-fashion -- /bin/sh

# View HPA status
kubectl get hpa persona-fashion -n persona-fashion --watch

# Check pod distribution
kubectl get pods -n persona-fashion -o wide

# Describe resources
kubectl describe deployment persona-fashion -n persona-fashion
kubectl describe hpa persona-fashion -n persona-fashion
kubectl describe pdb persona-fashion -n persona-fashion
```

### Health Checks

```bash
# Check readiness
kubectl get endpoints persona-fashion -n persona-fashion

# Test health endpoint
kubectl run -it --rm debug --image=curlimages/curl --restart=Never -- \
  curl http://persona-fashion.persona-fashion.svc.cluster.local/api/health

# Check metrics endpoint
kubectl run -it --rm debug --image=curlimages/curl --restart=Never -- \
  curl http://persona-fashion.persona-fashion.svc.cluster.local:9090/metrics
```

## 🔧 Troubleshooting

### Common Issues

#### Pods not starting
```bash
# Check events
kubectl get events -n persona-fashion --sort-by='.lastTimestamp'

# Check pod status
kubectl describe pod <pod-name> -n persona-fashion

# Check logs
kubectl logs <pod-name> -n persona-fashion --previous
```

#### Database connection issues
```bash
# Verify secret exists
kubectl get secret persona-secrets -n persona-fashion

# Check secret content (base64 encoded)
kubectl get secret persona-secrets -n persona-fashion -o yaml

# Test database connectivity
kubectl run -it --rm psql --image=postgres:15 --restart=Never -- \
  psql "postgresql://user:pass@host:5432/db?sslmode=require" -c "SELECT 1"
```

#### Ingress not working
```bash
# Check ingress status
kubectl describe ingress persona-fashion -n persona-fashion

# Check ingress controller logs
kubectl logs -n ingress-nginx deployment/ingress-nginx-controller

# Verify DNS resolution
nslookup persona.fashion
```

## 📈 Performance Tuning

### Database Connection Pool
```yaml
# Adjust in configmap.yaml
POOL_SIZE: "50"          # Increase for high traffic
MAX_CONNECTIONS: "10000"  # Match expected concurrent users
```

### Node Affinity for Performance
```yaml
# Add to deployment for SSD nodes
nodeSelector:
  disktype: ssd
  node.kubernetes.io/instance-type: c5.2xlarge
```

### Cluster Autoscaler
```bash
# Ensure cluster autoscaler is configured
kubectl apply -f https://github.com/kubernetes/autoscaler/...
```

## 🔄 CI/CD Integration

### GitHub Actions
```yaml
# .github/workflows/deploy.yml
- name: Deploy to Kubernetes
  run: |
    kubectl apply -k k8s/overlays/${{ env.ENVIRONMENT }}
    kubectl rollout status deployment/persona-fashion -n persona-fashion
```

### GitLab CI
```yaml
# .gitlab-ci.yml
deploy:
  script:
    - kubectl apply -k k8s/overlays/${CI_ENVIRONMENT_NAME}
    - kubectl rollout status deployment/persona-fashion -n persona-fashion
```

### ArgoCD
```yaml
# argocd-app.yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: persona-fashion
spec:
  source:
    repoURL: https://github.com/persona-fashion/platform
    path: k8s/overlays/production
    targetRevision: main
```

## 📝 Maintenance

### Regular Tasks

1. **Weekly**:
   - Review HPA metrics and adjust thresholds
   - Check PDB violations
   - Review error logs

2. **Monthly**:
   - Update container images
   - Rotate secrets
   - Review resource utilization

3. **Quarterly**:
   - Kubernetes version upgrades
   - Security patches
   - Performance baseline review

## 🆘 Support

For issues or questions:
- Create an issue in the repository
- Contact DevOps team: devops@persona.fashion
- Slack: #persona-platform-ops

## 📚 Additional Resources

- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Kustomize Documentation](https://kustomize.io/)
- [NGINX Ingress Controller](https://kubernetes.github.io/ingress-nginx/)
- [Horizontal Pod Autoscaler](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/)
- [Network Policies](https://kubernetes.io/docs/concepts/services-networking/network-policies/)

---

**Last Updated**: January 2025
**Version**: 1.0.0
**Maintained By**: PERSONA Fashion DevOps Team