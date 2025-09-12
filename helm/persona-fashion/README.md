# PERSONA Fashion Platform - Helm Chart

Enterprise-grade Helm chart for deploying the PERSONA Fashion Platform on Kubernetes.

## 📦 Installation

### Add Helm Repository (if published)

```bash
helm repo add persona https://charts.persona.fashion
helm repo update
```

### Install from Local Chart

#### Basic Installation

```bash
# Install with default values
helm install persona-fashion ./helm/persona-fashion \
  --namespace persona-fashion \
  --create-namespace

# Install with custom values file
helm install persona-fashion ./helm/persona-fashion \
  --namespace persona-fashion \
  --create-namespace \
  --values custom-values.yaml
```

#### Staging Deployment

```bash
helm install persona-fashion-staging ./helm/persona-fashion \
  --namespace persona-fashion-staging \
  --create-namespace \
  --values helm/persona-fashion/values-staging.yaml \
  --set secrets.DATABASE_URL=$DATABASE_URL \
  --set secrets.REDIS_URL=$REDIS_URL
```

#### Production Deployment

```bash
helm install persona-fashion ./helm/persona-fashion \
  --namespace persona-fashion \
  --create-namespace \
  --values helm/persona-fashion/values-production.yaml \
  --set-file secrets=secrets.yaml
```

## 🔧 Configuration

### Key Configuration Options

| Parameter | Description | Default |
|-----------|-------------|---------|
| `replicaCount` | Number of replicas | `3` |
| `image.repository` | Container image repository | `gcr.io/persona-fashion/app` |
| `image.tag` | Container image tag | `v1.0.0` |
| `image.pullPolicy` | Image pull policy | `IfNotPresent` |
| `service.type` | Kubernetes service type | `ClusterIP` |
| `service.port` | Service port | `80` |
| `ingress.enabled` | Enable ingress | `true` |
| `ingress.className` | Ingress class | `nginx` |
| `ingress.hosts` | Ingress hostnames | `[persona.fashion]` |
| `resources.limits.cpu` | CPU limit | `500m` |
| `resources.limits.memory` | Memory limit | `512Mi` |
| `autoscaling.enabled` | Enable HPA | `true` |
| `autoscaling.minReplicas` | Minimum replicas | `3` |
| `autoscaling.maxReplicas` | Maximum replicas | `10` |

### Using External Secrets

```bash
# Create secret separately
kubectl create secret generic persona-secrets \
  --from-env-file=secrets.env \
  --namespace persona-fashion

# Install chart without inline secrets
helm install persona-fashion ./helm/persona-fashion \
  --namespace persona-fashion \
  --set secrets=null
```

### Custom Values File Example

Create `custom-values.yaml`:

```yaml
replicaCount: 5

image:
  repository: my-registry.io/persona-fashion
  tag: v2.0.0

ingress:
  hosts:
    - host: my-domain.com
      paths:
        - path: /
          pathType: Prefix

resources:
  requests:
    cpu: 1000m
    memory: 1Gi
  limits:
    cpu: 2000m
    memory: 2Gi

autoscaling:
  enabled: true
  minReplicas: 5
  maxReplicas: 20
  targetCPUUtilizationPercentage: 50

config:
  NODE_ENV: production
  LOG_LEVEL: info
  ENABLE_PREMIUM_FEATURES: "true"

secrets:
  DATABASE_URL: "postgresql://..."
  REDIS_URL: "redis://..."
  # ... other secrets
```

## 🚀 Common Operations

### Upgrade

```bash
# Upgrade with new values
helm upgrade persona-fashion ./helm/persona-fashion \
  --namespace persona-fashion \
  --values values-production.yaml

# Upgrade with new image
helm upgrade persona-fashion ./helm/persona-fashion \
  --namespace persona-fashion \
  --set image.tag=v1.1.0

# Dry run to preview changes
helm upgrade persona-fashion ./helm/persona-fashion \
  --namespace persona-fashion \
  --dry-run --debug
```

### Rollback

```bash
# View history
helm history persona-fashion -n persona-fashion

# Rollback to previous version
helm rollback persona-fashion -n persona-fashion

# Rollback to specific revision
helm rollback persona-fashion 3 -n persona-fashion
```

### Uninstall

```bash
helm uninstall persona-fashion -n persona-fashion

# Keep history for rollback
helm uninstall persona-fashion -n persona-fashion --keep-history
```

## 📊 Monitoring

### View Resources

```bash
# Get all resources
helm get manifest persona-fashion -n persona-fashion

# Get values
helm get values persona-fashion -n persona-fashion

# Get notes
helm get notes persona-fashion -n persona-fashion

# Status
helm status persona-fashion -n persona-fashion
```

### Testing

```bash
# Run tests
helm test persona-fashion -n persona-fashion

# Debug installation
helm install persona-fashion ./helm/persona-fashion \
  --namespace persona-fashion \
  --dry-run --debug
```

## 🔐 Security Considerations

### Using Helm Secrets Plugin

Install helm-secrets plugin:

```bash
helm plugin install https://github.com/jkroepke/helm-secrets
```

Create encrypted values:

```bash
# Create secrets file
cat > secrets.yaml << EOF
secrets:
  DATABASE_URL: postgresql://...
  REDIS_URL: redis://...
EOF

# Encrypt with SOPS
sops -e secrets.yaml > secrets.enc.yaml

# Install with encrypted secrets
helm secrets install persona-fashion ./helm/persona-fashion \
  -f helm/persona-fashion/values-production.yaml \
  -f secrets.enc.yaml
```

### Using Sealed Secrets

```bash
# Install sealed-secrets controller
kubectl apply -f https://github.com/bitnami-labs/sealed-secrets/releases/download/v0.18.0/controller.yaml

# Create sealed secret
echo -n 'postgresql://...' | kubectl create secret generic persona-secrets \
  --dry-run=client \
  --from-literal=DATABASE_URL=/dev/stdin \
  -o yaml | kubeseal -o yaml > sealed-secrets.yaml

# Apply sealed secret
kubectl apply -f sealed-secrets.yaml
```

## 🎯 Production Best Practices

### 1. Resource Limits

Always set resource requests and limits:

```yaml
resources:
  requests:
    memory: "512Mi"
    cpu: "500m"
  limits:
    memory: "1Gi"
    cpu: "1000m"
```

### 2. Health Checks

Configure proper health checks:

```yaml
livenessProbe:
  httpGet:
    path: /api/health
    port: http
  initialDelaySeconds: 30
  periodSeconds: 30

readinessProbe:
  httpGet:
    path: /api/ready
    port: http
  initialDelaySeconds: 10
  periodSeconds: 10
```

### 3. Pod Disruption Budgets

Enable PDB for high availability:

```yaml
podDisruptionBudget:
  enabled: true
  minAvailable: 3
```

### 4. Anti-affinity Rules

Distribute pods across nodes:

```yaml
affinity:
  podAntiAffinity:
    requiredDuringSchedulingIgnoredDuringExecution:
    - labelSelector:
        matchExpressions:
        - key: app
          operator: In
          values:
          - persona-fashion
      topologyKey: kubernetes.io/hostname
```

### 5. Network Policies

Enable network policies for security:

```yaml
networkPolicy:
  enabled: true
  policyTypes:
    - Ingress
    - Egress
```

## 📋 Helm Values Reference

See [values.yaml](values.yaml) for complete configuration options with descriptions.

## 🔄 CI/CD Integration

### GitHub Actions

```yaml
- name: Deploy with Helm
  run: |
    helm upgrade --install persona-fashion ./helm/persona-fashion \
      --namespace persona-fashion \
      --values helm/persona-fashion/values-production.yaml \
      --set image.tag=${{ github.sha }} \
      --wait
```

### ArgoCD

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: persona-fashion
spec:
  source:
    repoURL: https://github.com/persona-fashion/platform
    path: helm/persona-fashion
    targetRevision: main
    helm:
      valueFiles:
        - values-production.yaml
```

### Flux v2

```yaml
apiVersion: helm.toolkit.fluxcd.io/v2beta1
kind: HelmRelease
metadata:
  name: persona-fashion
spec:
  interval: 5m
  chart:
    spec:
      chart: ./helm/persona-fashion
      sourceRef:
        kind: GitRepository
        name: persona-fashion
  values:
    image:
      tag: v1.0.0
```

## 🆘 Troubleshooting

### Debug Installation

```bash
# Dry run with debug
helm install persona-fashion ./helm/persona-fashion \
  --dry-run --debug

# Get generated manifests
helm template persona-fashion ./helm/persona-fashion

# Lint chart
helm lint ./helm/persona-fashion
```

### Common Issues

1. **ImagePullBackOff**: Check image repository and credentials
2. **CrashLoopBackOff**: Check logs and health checks
3. **Pending pods**: Check resource availability and node selectors
4. **Service unavailable**: Check ingress and service configuration

## 📚 Additional Resources

- [Helm Documentation](https://helm.sh/docs/)
- [Helm Best Practices](https://helm.sh/docs/chart_best_practices/)
- [Artifact Hub](https://artifacthub.io/)

---

**Chart Version**: 1.0.0
**App Version**: 1.0.0
**Maintained By**: PERSONA Fashion DevOps Team