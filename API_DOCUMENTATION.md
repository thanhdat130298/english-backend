# English Backend API Documentation

## Base URL
```
http://localhost:5000/api
```

## Vocabulary Endpoints

### 1. Get All Vocabulary Items
**GET** `/vocabulary`

Lấy danh sách từ vựng với pagination, search và sorting.

**Query Parameters:**
- `page` (optional): Số trang (default: 1)
- `limit` (optional): Số items per page (default: 10)
- `search` (optional): Tìm kiếm theo word hoặc meaning
- `sortBy` (optional): Sắp xếp theo field (default: 'createdAt')
- `sortOrder` (optional): Thứ tự sắp xếp 'asc' hoặc 'desc' (default: 'desc')

**Example:**
```
GET /api/vocabulary?page=1&limit=5&search=hello&sortBy=word&sortOrder=asc
```

**Response:**
```json
{
  "data": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
      "word": "hello",
      "meaning": "xin chào",
      "example": "Hello, how are you?",
      "note": "formal greeting",
      "createdAt": "2023-07-20T10:30:00.000Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 50,
    "itemsPerPage": 10
  }
}
```

### 2. Get Vocabulary Statistics
**GET** `/vocabulary/stats`

Lấy thống kê về từ vựng.

**Response:**
```json
{
  "total": 150,
  "today": 5,
  "thisWeek": 25,
  "thisMonth": 80
}
```

### 3. Get Single Vocabulary Item
**GET** `/vocabulary/:id`

Lấy thông tin chi tiết của một từ vựng.

**Parameters:**
- `id`: ID của từ vựng

**Example:**
```
GET /api/vocabulary/60f7b3b3b3b3b3b3b3b3b3b3
```

**Response:**
```json
{
  "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
  "word": "hello",
  "meaning": "xin chào",
  "example": "Hello, how are you?",
  "note": "formal greeting",
  "createdAt": "2023-07-20T10:30:00.000Z"
}
```

### 4. Create New Vocabulary Item
**POST** `/vocabulary`

Tạo từ vựng mới.

**Request Body:**
```json
{
  "word": "hello",
  "meaning": "xin chào",
  "example": "Hello, how are you?",
  "note": "formal greeting"
}
```

**Validation:**
- `word` (required): Không được để trống
- Từ vựng không được trùng lặp

**Response:**
```json
{
  "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
  "word": "hello",
  "meaning": "xin chào",
  "example": "Hello, how are you?",
  "note": "formal greeting",
  "createdAt": "2023-07-20T10:30:00.000Z"
}
```

### 5. Update Vocabulary Item
**PUT** `/vocabulary/:id`

Cập nhật từ vựng.

**Parameters:**
- `id`: ID của từ vựng

**Request Body:**
```json
{
  "word": "hello",
  "meaning": "xin chào (cập nhật)",
  "example": "Hello, nice to meet you!",
  "note": "informal greeting"
}
```

**Validation:**
- `word` (required): Không được để trống
- Từ vựng không được trùng lặp với từ khác

**Response:**
```json
{
  "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
  "word": "hello",
  "meaning": "xin chào (cập nhật)",
  "example": "Hello, nice to meet you!",
  "note": "informal greeting",
  "createdAt": "2023-07-20T10:30:00.000Z"
}
```

### 6. Delete Single Vocabulary Item
**DELETE** `/vocabulary/:id`

Xóa một từ vựng.

**Parameters:**
- `id`: ID của từ vựng

**Example:**
```
DELETE /api/vocabulary/60f7b3b3b3b3b3b3b3b3b3b3
```

**Response:**
```
Status: 204 No Content
```

### 7. Delete Multiple Vocabulary Items
**DELETE** `/vocabulary`

Xóa nhiều từ vựng cùng lúc.

**Request Body:**
```json
{
  "ids": ["60f7b3b3b3b3b3b3b3b3b3b3", "60f7b3b3b3b3b3b3b3b3b3b4"]
}
```

**Response:**
```json
{
  "message": "Successfully deleted 2 vocabulary items",
  "deletedCount": 2
}
```

## Translation Endpoints

### 1. Translate Text
**POST** `/translate`

Dịch văn bản.

**Request Body:**
```json
{
  "text": "Hello world",
  "targetLang": "vi"
}
```

**Response:**
```json
{
  "translatedText": "Hello world (translated to vi)"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "error": "Word is required"
}
```

### 404 Not Found
```json
{
  "error": "Vocabulary not found"
}
```

### 409 Conflict
```json
{
  "error": "Word already exists"
}
```

### 500 Internal Server Error
```json
{
  "error": "Failed to fetch vocabulary",
  "message": "Error details"
}
```

## Database Schema

### Vocabulary Model
```javascript
{
  word: String (required),
  meaning: String,
  example: String,
  note: String,
  createdAt: Date (auto-generated)
}
```

## Features

### ✅ Implemented Features
- ✅ CRUD operations cho từ vựng
- ✅ Pagination với search và sorting
- ✅ Validation và error handling
- ✅ Duplicate word prevention
- ✅ Statistics endpoint
- ✅ Bulk delete operations
- ✅ Translation service (mock)

### 🔄 Future Enhancements
- 🔄 Real translation API integration
- 🔄 User authentication
- 🔄 Vocabulary categories/tags
- 🔄 Import/export functionality
- 🔄 Learning progress tracking
- 🔄 Spaced repetition algorithm
