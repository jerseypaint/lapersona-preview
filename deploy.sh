#!/bin/bash

# PERSONA Fashion Platform - Kubernetes Deployment Script
# Usage: ./deploy.sh [staging|production] [apply|delete|status]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Default values
ENVIRONMENT=${1:-staging}
ACTION=${2:-apply}
NAMESPACE="persona-fashion"
HELM_RELEASE="persona-fashion"

# Function to print colored output
print_message() {
    local color=$1
    local message=$2
    echo -e "${color}${message}${NC}"
}

# Function to check prerequisites
check_prerequisites() {
    print_message "$YELLOW" "🔍 Checking prerequisites..."
    
    # Check kubectl
    if ! command -v kubectl &> /dev/null; then
        print_message "$RED" "❌ kubectl is not installed"
        exit 1
    fi
    
    # Check kustomize (optional, kubectl has it built-in)
    if command -v kustomize &> /dev/null; then
        print_message "$GREEN" "✅ kustomize found"
    else
        print_message "$YELLOW" "⚠️  kustomize not found, using kubectl built-in version"
    fi
    
    # Check helm (optional)
    if command -v helm &> /dev/null; then
        print_message "$GREEN" "✅ helm found"
        HELM_AVAILABLE=true
    else
        print_message "$YELLOW" "⚠️  helm not found, will use kustomize deployment"
        HELM_AVAILABLE=false
    fi
    
    # Check cluster connectivity
    if kubectl cluster-info &> /dev/null; then
        print_message "$GREEN" "✅ Connected to Kubernetes cluster"
        kubectl cluster-info
    else
        print_message "$RED" "❌ Cannot connect to Kubernetes cluster"
        exit 1
    fi
}

# Function to create namespace
create_namespace() {
    local ns=$1
    if kubectl get namespace "$ns" &> /dev/null; then
        print_message "$GREEN" "✅ Namespace $ns already exists"
    else
        print_message "$YELLOW" "📦 Creating namespace $ns..."
        kubectl create namespace "$ns"
    fi
}

# Function to check secrets
check_secrets() {
    local ns=$1
    if kubectl get secret persona-secrets -n "$ns" &> /dev/null; then
        print_message "$GREEN" "✅ Secrets found in namespace $ns"
    else
        print_message "$RED" "❌ Secrets not found in namespace $ns"
        print_message "$YELLOW" "Please create secrets first:"
        echo "kubectl create secret generic persona-secrets \\"
        echo "  --from-env-file=secrets.env \\"
        echo "  --namespace=$ns"
        exit 1
    fi
}

# Function to deploy with kustomize
deploy_kustomize() {
    local env=$1
    local action=$2
    local ns=$3
    
    if [ "$env" == "production" ]; then
        ns="persona-fashion"
    else
        ns="persona-fashion-$env"
    fi
    
    print_message "$YELLOW" "🚀 Deploying to $env environment with Kustomize..."
    
    case $action in
        apply)
            create_namespace "$ns"
            check_secrets "$ns"
            print_message "$GREEN" "📝 Applying manifests..."
            kubectl apply -k "k8s/overlays/$env"
            print_message "$GREEN" "⏳ Waiting for rollout..."
            kubectl rollout status deployment/persona-fashion -n "$ns" --timeout=5m
            ;;
        delete)
            print_message "$YELLOW" "🗑️  Deleting deployment..."
            kubectl delete -k "k8s/overlays/$env" --ignore-not-found=true
            ;;
        status)
            print_message "$YELLOW" "📊 Checking status..."
            kubectl get all -n "$ns"
            echo ""
            kubectl get ingress -n "$ns"
            echo ""
            kubectl get hpa -n "$ns"
            ;;
        *)
            print_message "$RED" "❌ Unknown action: $action"
            exit 1
            ;;
    esac
}

# Function to deploy with helm
deploy_helm() {
    local env=$1
    local action=$2
    local ns=$3
    
    if [ "$env" == "production" ]; then
        ns="persona-fashion"
        VALUES_FILE="helm/persona-fashion/values-production.yaml"
    else
        ns="persona-fashion-$env"
        VALUES_FILE="helm/persona-fashion/values-$env.yaml"
    fi
    
    print_message "$YELLOW" "🎯 Deploying to $env environment with Helm..."
    
    case $action in
        apply)
            create_namespace "$ns"
            check_secrets "$ns"
            print_message "$GREEN" "📝 Installing/upgrading Helm release..."
            
            if [ -f "$VALUES_FILE" ]; then
                helm upgrade --install "$HELM_RELEASE" ./helm/persona-fashion \
                    --namespace "$ns" \
                    --values "$VALUES_FILE" \
                    --wait \
                    --timeout 5m
            else
                helm upgrade --install "$HELM_RELEASE" ./helm/persona-fashion \
                    --namespace "$ns" \
                    --wait \
                    --timeout 5m
            fi
            ;;
        delete)
            print_message "$YELLOW" "🗑️  Deleting Helm release..."
            helm uninstall "$HELM_RELEASE" -n "$ns" --wait || true
            ;;
        status)
            print_message "$YELLOW" "📊 Checking Helm release status..."
            helm status "$HELM_RELEASE" -n "$ns"
            echo ""
            kubectl get all -n "$ns"
            ;;
        *)
            print_message "$RED" "❌ Unknown action: $action"
            exit 1
            ;;
    esac
}

# Function to show deployment info
show_info() {
    local ns=$1
    print_message "$GREEN" "✨ Deployment complete!"
    echo ""
    print_message "$YELLOW" "📋 Useful commands:"
    echo "  kubectl get pods -n $ns"
    echo "  kubectl logs -f deployment/persona-fashion -n $ns"
    echo "  kubectl port-forward svc/persona-fashion 5000:80 -n $ns"
    echo "  kubectl exec -it deployment/persona-fashion -n $ns -- /bin/sh"
    echo ""
    
    # Get ingress info
    if kubectl get ingress persona-fashion -n "$ns" &> /dev/null; then
        print_message "$YELLOW" "🌐 Ingress information:"
        kubectl get ingress persona-fashion -n "$ns"
    fi
}

# Main script
main() {
    print_message "$GREEN" "======================================"
    print_message "$GREEN" "PERSONA Fashion Platform Deployment"
    print_message "$GREEN" "======================================"
    echo ""
    
    check_prerequisites
    
    # Determine namespace based on environment
    if [ "$ENVIRONMENT" == "production" ]; then
        NAMESPACE="persona-fashion"
    else
        NAMESPACE="persona-fashion-$ENVIRONMENT"
    fi
    
    # Check if deployment method preference exists
    if [ -f ".deploy-method" ]; then
        DEPLOY_METHOD=$(cat .deploy-method)
    else
        # Ask user for preference
        if [ "$HELM_AVAILABLE" = true ]; then
            print_message "$YELLOW" "Choose deployment method:"
            echo "1) Kustomize (recommended)"
            echo "2) Helm"
            read -p "Enter choice [1-2]: " choice
            case $choice in
                2)
                    DEPLOY_METHOD="helm"
                    echo "helm" > .deploy-method
                    ;;
                *)
                    DEPLOY_METHOD="kustomize"
                    echo "kustomize" > .deploy-method
                    ;;
            esac
        else
            DEPLOY_METHOD="kustomize"
        fi
    fi
    
    # Deploy based on method
    if [ "$DEPLOY_METHOD" == "helm" ] && [ "$HELM_AVAILABLE" = true ]; then
        deploy_helm "$ENVIRONMENT" "$ACTION" "$NAMESPACE"
    else
        deploy_kustomize "$ENVIRONMENT" "$ACTION" "$NAMESPACE"
    fi
    
    # Show info if deployment was successful
    if [ "$ACTION" == "apply" ]; then
        show_info "$NAMESPACE"
    fi
    
    print_message "$GREEN" "✅ Done!"
}

# Run main function
main