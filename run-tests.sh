#!/bin/bash

# PERSONA Fashion Platform Test Runner Script
# Run this script to execute various test suites

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "🧪 PERSONA Fashion Platform Test Suite"
echo "======================================="

# Function to run tests
run_test() {
    local test_name=$1
    local test_command=$2
    
    echo -e "\n${YELLOW}Running ${test_name}...${NC}"
    eval $test_command
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ ${test_name} passed${NC}"
    else
        echo -e "${RED}✗ ${test_name} failed${NC}"
        exit 1
    fi
}

# Parse command line arguments
case "$1" in
    unit)
        run_test "Unit Tests" "npx vitest run"
        ;;
    unit:watch)
        run_test "Unit Tests (Watch Mode)" "npx vitest watch"
        ;;
    unit:ui)
        run_test "Unit Tests (UI Mode)" "npx vitest --ui"
        ;;
    coverage)
        run_test "Unit Tests with Coverage" "npx vitest run --coverage"
        ;;
    integration)
        run_test "Integration Tests" "npx vitest run --config vitest.integration.config.ts"
        ;;
    e2e)
        echo "Installing Playwright browsers if needed..."
        npx playwright install
        run_test "E2E Tests" "npx playwright test"
        ;;
    e2e:ui)
        run_test "E2E Tests (UI Mode)" "npx playwright test --ui"
        ;;
    e2e:headed)
        run_test "E2E Tests (Headed Mode)" "npx playwright test --headed"
        ;;
    e2e:debug)
        run_test "E2E Tests (Debug Mode)" "npx playwright test --debug"
        ;;
    load)
        echo "Note: K6 must be installed separately"
        echo "Visit: https://k6.io/docs/getting-started/installation/"
        run_test "Load Tests" "k6 run tests/load/performance-test.js"
        ;;
    load:spike)
        run_test "Spike Test" "k6 run tests/load/performance-test.js --env TEST_TYPE=spike"
        ;;
    load:stress)
        run_test "Stress Test" "k6 run tests/load/performance-test.js --env TEST_TYPE=stress"
        ;;
    load:soak)
        run_test "Soak Test" "k6 run tests/load/performance-test.js --env TEST_TYPE=soak"
        ;;
    all)
        echo "Running all test suites..."
        run_test "Unit Tests" "npx vitest run"
        run_test "Integration Tests" "npx vitest run --config vitest.integration.config.ts"
        run_test "E2E Tests" "npx playwright test"
        echo -e "${GREEN}✓ All tests completed successfully!${NC}"
        ;;
    quick)
        echo "Running quick test suite (unit + integration)..."
        run_test "Unit Tests" "npx vitest run"
        run_test "Integration Tests" "npx vitest run --config vitest.integration.config.ts"
        ;;
    *)
        echo "Usage: ./run-tests.sh [command]"
        echo ""
        echo "Commands:"
        echo "  unit          - Run unit tests"
        echo "  unit:watch    - Run unit tests in watch mode"
        echo "  unit:ui       - Run unit tests with UI"
        echo "  coverage      - Run unit tests with coverage"
        echo "  integration   - Run integration tests"
        echo "  e2e           - Run E2E tests"
        echo "  e2e:ui        - Run E2E tests with UI"
        echo "  e2e:headed    - Run E2E tests in headed mode"
        echo "  e2e:debug     - Run E2E tests in debug mode"
        echo "  load          - Run load tests"
        echo "  load:spike    - Run spike test"
        echo "  load:stress   - Run stress test"
        echo "  load:soak     - Run soak test (long duration)"
        echo "  all           - Run all test suites"
        echo "  quick         - Run unit and integration tests only"
        ;;
esac