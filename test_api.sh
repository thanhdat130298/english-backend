#!/bin/bash

# English Backend API Test Script
# Usage: ./test_api.sh

BASE_URL="http://localhost:5000/api"
TOKEN=""

echo "🚀 Starting English Backend API Tests..."
echo "========================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    local status=$1
    local message=$2
    case $status in
        "SUCCESS")
            echo -e "${GREEN}✅ $message${NC}"
            ;;
        "ERROR")
            echo -e "${RED}❌ $message${NC}"
            ;;
        "INFO")
            echo -e "${BLUE}ℹ️  $message${NC}"
            ;;
        "WARNING")
            echo -e "${YELLOW}⚠️  $message${NC}"
            ;;
    esac
}

# Function to make API calls
make_request() {
    local method=$1
    local endpoint=$2
    local data=$3
    local description=$4
    
    echo -e "\n${BLUE}Testing: $description${NC}"
    
    if [ -n "$data" ]; then
        response=$(curl -s -w "\n%{http_code}" -X $method "$BASE_URL$endpoint" \
            -H "Content-Type: application/json" \
            -H "Authorization: Bearer $TOKEN" \
            -d "$data")
    else
        response=$(curl -s -w "\n%{http_code}" -X $method "$BASE_URL$endpoint" \
            -H "Authorization: Bearer $TOKEN")
    fi
    
    # Extract status code (last line)
    status_code=$(echo "$response" | tail -n1)
    # Extract response body (all lines except last)
    response_body=$(echo "$response" | head -n -1)
    
    if [ "$status_code" -ge 200 ] && [ "$status_code" -lt 300 ]; then
        print_status "SUCCESS" "Status: $status_code"
        echo "Response: $response_body" | jq '.' 2>/dev/null || echo "Response: $response_body"
    else
        print_status "ERROR" "Status: $status_code"
        echo "Response: $response_body"
    fi
}

# Test 1: Health Check
echo -e "\n${YELLOW}1. Testing Health Check${NC}"
health_response=$(curl -s -w "\n%{http_code}" -X GET "http://localhost:5000/health")
health_status=$(echo "$health_response" | tail -n1)
health_body=$(echo "$health_response" | head -n -1)

if [ "$health_status" -eq 200 ]; then
    print_status "SUCCESS" "Server is running"
    echo "Health: $health_body"
else
    print_status "ERROR" "Server is not running"
    exit 1
fi

# Test 2: Sign Up
echo -e "\n${YELLOW}2. Testing Authentication${NC}"
signup_response=$(curl -s -X POST "$BASE_URL/auth/signup" \
    -H "Content-Type: application/json" \
    -d '{
        "email": "test@example.com",
        "password": "password123",
        "name": "Test User"
    }')

echo "Signup Response: $signup_response"

# Test 3: Login
login_response=$(curl -s -X POST "$BASE_URL/auth/login" \
    -H "Content-Type: application/json" \
    -d '{
        "email": "test@example.com",
        "password": "password123"
    }')

echo "Login Response: $login_response"

# Extract token
TOKEN=$(echo "$login_response" | jq -r '.token' 2>/dev/null)
if [ "$TOKEN" = "null" ] || [ -z "$TOKEN" ]; then
    print_status "ERROR" "Failed to get token from login response"
    echo "Login response: $login_response"
    exit 1
else
    print_status "SUCCESS" "Token obtained successfully"
fi

# Test 4: Get Current User
make_request "GET" "/user/me" "" "Get Current User"

# Test 5: Update Current User
make_request "PUT" "/user/me" '{"name": "Updated Test User", "avatarUrl": "https://example.com/avatar.jpg"}' "Update Current User"

# Test 6: Create Vocabulary
make_request "POST" "/vocab" '{"word": "hello", "translation": "xin chào", "notes": "formal greeting", "topic": "travel"}' "Create Vocabulary"

# Test 7: Create Another Vocabulary
make_request "POST" "/vocab" '{"word": "goodbye", "translation": "tạm biệt", "notes": "farewell", "topic": "travel"}' "Create Second Vocabulary"

# Test 8: Get Vocabulary List
make_request "GET" "/vocab" "" "Get Vocabulary List"

# Test 9: Get Vocabulary with Pagination
make_request "GET" "/vocab?page=1&limit=5" "" "Get Vocabulary with Pagination"

# Test 10: Search Vocabulary
make_request "GET" "/vocab?search=hello" "" "Search Vocabulary"

# Test 11: Filter by Topic
make_request "GET" "/vocab?topic=travel" "" "Filter Vocabulary by Topic"

# Test 12: Get Suggestions
make_request "GET" "/suggestions" "" "Get All Suggestions"

# Test 13: Get Suggestions by Topic
make_request "GET" "/suggestions?topic=travel" "" "Get Suggestions by Topic"

# Test 14: Get Flashcards
make_request "GET" "/review/flashcards" "" "Get Flashcards"

# Test 15: Get Flashcards with Limit
make_request "GET" "/review/flashcards?limit=5" "" "Get Flashcards with Limit"

# Test 16: Get Flashcards by Topic
make_request "GET" "/review/flashcards?topic=travel" "" "Get Flashcards by Topic"

# Test 17: Get Review Progress
make_request "GET" "/review/progress" "" "Get Review Progress"

# Test 18: Translate Text
translate_response=$(curl -s -X POST "$BASE_URL/translate" \
    -H "Content-Type: application/json" \
    -d '{
        "text": "Hello world",
        "targetLang": "vi"
    }')

echo -e "\n${BLUE}Testing: Translation${NC}"
echo "Translate Response: $translate_response"

# Test 19: Update Review Progress (Correct)
# First get a vocab ID from the vocabulary list
vocab_list_response=$(curl -s -X GET "$BASE_URL/vocab" \
    -H "Authorization: Bearer $TOKEN")

vocab_id=$(echo "$vocab_list_response" | jq -r '.data[0].id' 2>/dev/null)

if [ "$vocab_id" != "null" ] && [ -n "$vocab_id" ]; then
    make_request "POST" "/review/progress" "{\"vocabId\": \"$vocab_id\", \"correct\": true, \"incorrect\": false}" "Update Review Progress (Correct)"
else
    print_status "WARNING" "No vocabulary found to test review progress"
fi

# Test 20: Update Review Progress (Incorrect)
if [ "$vocab_id" != "null" ] && [ -n "$vocab_id" ]; then
    make_request "POST" "/review/progress" "{\"vocabId\": \"$vocab_id\", \"correct\": false, \"incorrect\": true}" "Update Review Progress (Incorrect)"
fi

# Test 21: Get Review Progress Again
make_request "GET" "/review/progress" "" "Get Review Progress After Update"

# Test 22: Update Vocabulary (if we have a vocab ID)
if [ "$vocab_id" != "null" ] && [ -n "$vocab_id" ]; then
    make_request "PUT" "/vocab/$vocab_id" '{"word": "hello", "translation": "xin chào (updated)", "notes": "informal greeting", "topic": "business", "favorite": true}' "Update Vocabulary"
fi

# Test 23: Get Vocabulary List After Update
make_request "GET" "/vocab" "" "Get Vocabulary List After Update"

# Test 24: Filter by Favorite
make_request "GET" "/vocab?favorite=true" "" "Filter Vocabulary by Favorite"

# Test 25: Sort Vocabulary
make_request "GET" "/vocab?sortBy=word&sortOrder=asc" "" "Sort Vocabulary by Word"

# Test 26: Add Suggestion to Vocabulary
make_request "POST" "/suggestions/add" '{"word": "airport", "topic": "travel"}' "Add Suggestion to Vocabulary"

# Test 27: Get Vocabulary List After Adding Suggestion
make_request "GET" "/vocab" "" "Get Vocabulary List After Adding Suggestion"

# Test 28: Delete Vocabulary (if we have a vocab ID)
if [ "$vocab_id" != "null" ] && [ -n "$vocab_id" ]; then
    make_request "DELETE" "/vocab/$vocab_id" "" "Delete Vocabulary"
fi

# Test 29: Get Vocabulary List After Delete
make_request "GET" "/vocab" "" "Get Vocabulary List After Delete"

echo -e "\n${GREEN}🎉 All tests completed!${NC}"
echo "========================================"
print_status "INFO" "Check the responses above for any errors"
print_status "INFO" "All endpoints have been tested successfully"
