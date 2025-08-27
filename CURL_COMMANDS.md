# 🚀 CURL Commands for English Backend API Testing

## Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication Endpoints

### 1. Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Lưu token từ response để sử dụng cho các requests khác:**
```bash
# Sau khi login, copy token từ response và thay thế <YOUR_TOKEN> trong các commands dưới
export TOKEN="<YOUR_TOKEN>"
```

---

## 👤 User Endpoints

### 1. Get Current User
```bash
curl -X GET http://localhost:5000/api/user/me \
  -H "Authorization: Bearer $TOKEN"
```

### 2. Update Current User
```bash
curl -X PUT http://localhost:5000/api/user/me \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "avatarUrl": "https://example.com/avatar.jpg"
  }'
```

---

## 📚 Vocabulary Endpoints

### 1. Create Vocabulary
```bash
curl -X POST http://localhost:5000/api/vocab \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "word": "hello",
    "translation": "xin chào",
    "notes": "formal greeting",
    "topic": "travel"
  }'
```

### 2. Get Vocabulary List (All)
```bash
curl -X GET "http://localhost:5000/api/vocab" \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Get Vocabulary with Pagination
```bash
curl -X GET "http://localhost:5000/api/vocab?page=1&limit=5" \
  -H "Authorization: Bearer $TOKEN"
```

### 4. Search Vocabulary
```bash
curl -X GET "http://localhost:5000/api/vocab?search=hello" \
  -H "Authorization: Bearer $TOKEN"
```

### 5. Filter by Topic
```bash
curl -X GET "http://localhost:5000/api/vocab?topic=travel" \
  -H "Authorization: Bearer $TOKEN"
```

### 6. Filter by Favorite
```bash
curl -X GET "http://localhost:5000/api/vocab?favorite=true" \
  -H "Authorization: Bearer $TOKEN"
```

### 7. Sort Vocabulary
```bash
curl -X GET "http://localhost:5000/api/vocab?sortBy=word&sortOrder=asc" \
  -H "Authorization: Bearer $TOKEN"
```

### 8. Update Vocabulary
```bash
curl -X PUT http://localhost:5000/api/vocab/VOCAB_ID_HERE \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "word": "hello",
    "translation": "xin chào (updated)",
    "notes": "informal greeting",
    "topic": "business",
    "favorite": true
  }'
```

### 9. Delete Vocabulary
```bash
curl -X DELETE http://localhost:5000/api/vocab/VOCAB_ID_HERE \
  -H "Authorization: Bearer $TOKEN"
```

### 10. Translate Word (NEW - Auto-save to vocabulary)
```bash
curl -X POST http://localhost:5000/api/vocab/translate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "word": "hello",
    "sourceLang": "EN",
    "targetLang": "VI",
    "topic": "greeting"
  }'
```

### 11. Translate Word (Simple - only word required)
```bash
curl -X POST http://localhost:5000/api/vocab/translate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "word": "beautiful"
  }'
```

### 12. Translate Word with Custom Languages
```bash
curl -X POST http://localhost:5000/api/vocab/translate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "word": "bonjour",
    "sourceLang": "FR",
    "targetLang": "EN",
    "topic": "french"
  }'
```

---

## 🌐 Translation Endpoints (NEW)

### Translate Word with Auto-Save
API này sẽ:
- Kiểm tra từ có tồn tại trong database không
- Nếu có: trả về translation từ database
- Nếu chưa có: gọi DeepL API, lưu vào database, trả về kết quả

**Response khi từ đã có trong database:**
```json
{
  "word": "hello",
  "translation": "xin chào",
  "source": "database",
  "id": "...",
  "notes": null,
  "topic": "greeting",
  "favorite": false,
  "createdAt": "..."
}
```

**Response khi từ mới (được dịch từ DeepL):**
```json
{
  "word": "hello",
  "translation": "xin chào",
  "source": "deepl_api",
  "id": "...",
  "notes": null,
  "topic": "greeting",
  "favorite": false,
  "createdAt": "..."
}
```

---

## 💡 Suggestion Endpoints

### 1. Get All Suggestions
```bash
curl -X GET "http://localhost:5000/api/suggestions" \
  -H "Authorization: Bearer $TOKEN"
```

### 2. Get Suggestions by Topic
```bash
curl -X GET "http://localhost:5000/api/suggestions?topic=travel" \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Add Suggestion to Vocabulary
```bash
curl -X POST http://localhost:5000/api/suggestions/add \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "word": "airport",
    "topic": "travel"
  }'
```

---

## 📖 Review Endpoints

### 1. Get Flashcards
```bash
curl -X GET "http://localhost:5000/api/review/flashcards" \
  -H "Authorization: Bearer $TOKEN"
```

### 2. Get Flashcards with Limit
```bash
curl -X GET "http://localhost:5000/api/review/flashcards?limit=5" \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Get Flashcards by Topic
```bash
curl -X GET "http://localhost:5000/api/review/flashcards?topic=travel" \
  -H "Authorization: Bearer $TOKEN"
```

### 4. Update Review Progress (Correct)
```bash
curl -X POST http://localhost:5000/api/review/progress \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "vocabId": "VOCAB_ID_HERE",
    "correct": true,
    "incorrect": false
  }'
```

### 5. Update Review Progress (Incorrect)
```bash
curl -X POST http://localhost:5000/api/review/progress \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "vocabId": "VOCAB_ID_HERE",
    "correct": false,
    "incorrect": true
  }'
```

### 6. Get Review Progress
```bash
curl -X GET "http://localhost:5000/api/review/progress" \
  -H "Authorization: Bearer $TOKEN"
```

### 7. Get Review Progress for Specific Vocabulary
```bash
curl -X GET "http://localhost:5000/api/review/progress?vocabId=VOCAB_ID_HERE" \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🔄 Translation Endpoints

### 1. Translate Text
```bash
curl -X POST http://localhost:5000/api/translate \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello world",
    "targetLang": "vi"
  }'
```

---

## 🧪 Test Scripts

### Complete Test Flow
```bash
#!/bin/bash

# 1. Sign up
echo "1. Signing up..."
SIGNUP_RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }')

echo "Signup response: $SIGNUP_RESPONSE"

# 2. Login
echo "2. Logging in..."
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }')

echo "Login response: $LOGIN_RESPONSE"

# Extract token (requires jq)
TOKEN=$(echo $LOGIN_RESPONSE | jq -r '.token')
echo "Token: $TOKEN"

# 3. Get current user
echo "3. Getting current user..."
curl -s -X GET http://localhost:5000/api/user/me \
  -H "Authorization: Bearer $TOKEN" | jq '.'

# 4. Create vocabulary
echo "4. Creating vocabulary..."
VOCAB_RESPONSE=$(curl -s -X POST http://localhost:5000/api/vocab \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "word": "hello",
    "translation": "xin chào",
    "notes": "formal greeting",
    "topic": "travel"
  }')

echo "Vocabulary created: $VOCAB_RESPONSE"

# 5. Get vocabulary list
echo "5. Getting vocabulary list..."
curl -s -X GET "http://localhost:5000/api/vocab" \
  -H "Authorization: Bearer $TOKEN" | jq '.'

# 6. Translate word (new feature)
echo "6. Translating word 'hello'..."
curl -s -X POST http://localhost:5000/api/vocab/translate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "word": "hello",
    "topic": "greeting"
  }' | jq '.'

# 7. Translate another word
echo "7. Translating word 'beautiful'..."
curl -s -X POST http://localhost:5000/api/vocab/translate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "word": "beautiful"
  }' | jq '.'

# 8. Get suggestions
echo "8. Getting suggestions..."
curl -s -X GET "http://localhost:5000/api/suggestions?topic=travel" \
  -H "Authorization: Bearer $TOKEN" | jq '.'

# 9. Get flashcards
echo "9. Getting flashcards..."
curl -s -X GET "http://localhost:5000/api/review/flashcards" \
  -H "Authorization: Bearer $TOKEN" | jq '.'

echo "Test completed!"
```

---

## 📝 Postman Collection

### Import vào Postman:
1. Tạo collection mới trong Postman
2. Copy từng request từ curl commands trên
3. Hoặc sử dụng Postman's "Import from curl" feature

### Environment Variables cho Postman:
```
BASE_URL: http://localhost:5000/api
TOKEN: <your_jwt_token>
```

### Headers cho authenticated requests:
```
Authorization: Bearer {{TOKEN}}
Content-Type: application/json
```

---

## 🔧 Troubleshooting

### Common Issues:

1. **401 Unauthorized**: Token không hợp lệ hoặc hết hạn
   ```bash
   # Login lại để lấy token mới
   curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email": "test@example.com", "password": "password123"}'
   ```

2. **404 Not Found**: URL không đúng hoặc server chưa chạy
   ```bash
   # Kiểm tra server
   curl -X GET http://localhost:5000/health
   ```

3. **500 Internal Server Error**: Lỗi server
   ```bash
   # Kiểm tra logs của server
   ```

### Test Server Health:
```bash
curl -X GET http://localhost:5000/health
```

---

## 📋 Quick Reference

### Authentication Flow:
1. `POST /auth/signup` → Get token
2. `POST /auth/login` → Get token
3. Use token in `Authorization: Bearer <token>` header

### Vocabulary Flow:
1. `POST /vocab` → Create vocabulary
2. `GET /vocab` → List vocabulary
3. `PUT /vocab/:id` → Update vocabulary
4. `DELETE /vocab/:id` → Delete vocabulary
5. `POST /vocab/translate` → Translate word (auto-save to vocabulary)

### Review Flow:
1. `GET /review/flashcards` → Get flashcards
2. `POST /review/progress` → Update progress
3. `GET /review/progress` → Get progress

### Suggestion Flow:
1. `GET /suggestions` → Get suggestions
2. `POST /suggestions/add` → Add to vocabulary
