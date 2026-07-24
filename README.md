# Quora-like Backend API Server (Express.js & PostgreSQL)

ระบบ Backend API สำหรับเว็บไซต์ถาม-ตอบ (คล้าย Quora/Stack Overflow) พัฒนาด้วย Express.js และเชื่อมต่อฐานข้อมูล PostgreSQL ตามข้อกำหนดใน TechUp Backend Skill Checkpoint (Required Software Requirements)

---

## 🛠️ Tech Stack & Technologies Used

- **Runtime:** Node.js (ES Modules `.mjs`)
- **Framework:** Express.js
- **Database:** PostgreSQL (ใช้ `pg` Connection Pool)
- **Architecture:** Express Router Grouping (Clean & Modular Architecture)
- **Error Handling:** `try...catch` block สำหรับจัดการ exception ในทุกๆ Endpoint

---

## 📂 Project Structure

```text
backend-skill-checkpoint-express-server/
├── app.mjs                # Server entry point & Express setup
├── utils/
│   └── db.mjs             # PostgreSQL Connection Pool configuration
├── routes/
│   └── questions.mjs      # Express Router สำหรับจัดการคำถามและคำตอบ (/questions)
├── index.html             # Interactive Learning Guide & Checklist
├── postman_collection.json # 1-Click Postman API Test Collection
└── README.md              # คำอธิบายโปรเจกต์และการใช้งาน
```

---

## 🚀 API Endpoints Overview (Required Software Requirements)

### 📌 Question Endpoints (`/questions`)

| Method | Endpoint | Description | Status Code | Response Format |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/questions` | สร้างคำถามใหม่ | `201 Created` | `{"message": "Question created successfully."}` |
| `GET` | `/questions` | ดึงคำถามทั้งหมด | `200 OK` | `{"data": [...]}` |
| `GET` | `/questions/search` | ค้นหาคำถามตาม title / category | `200 OK` | `{"data": [...]}` |
| `GET` | `/questions/:questionId` | ดึงคำถามรายข้อตาม ID | `200 OK` / `404` | `{"data": {...}}` |
| `PUT` | `/questions/:questionId` | แก้ไขข้อมูลคำถาม | `200 OK` / `404` | `{"message": "Question updated successfully."}` |
| `DELETE` | `/questions/:questionId` | ลบคำถามตาม ID | `200 OK` / `404` | `{"message": "Question post has been deleted successfully."}` |

### 📌 Answer Endpoints (`/questions/:questionId/answers`)

| Method | Endpoint | Description | Status Code | Response Format |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/questions/:questionId/answers` | สร้างคำตอบให้คำถาม | `201 Created` / `404` | `{"message": "Answer created successfully."}` |
| `GET` | `/questions/:questionId/answers` | ดึงคำตอบทั้งหมดของคำถาม | `200 OK` / `404` | `{"data": [...]}` |
| `DELETE` | `/questions/:questionId/answers` | ลบคำตอบทั้งหมดของคำถาม | `200 OK` / `404` | `{"message": "All answers for the question have been deleted successfully."}` |

---

## ⚙️ Setup & How to Run

1. **ติดตั้ง Dependencies:**
   ```bash
   npm install
   ```

2. **ตั้งค่า PostgreSQL Database:**
   - ตรวจสอบว่า PostgreSQL Server เปิดใช้งานอยู่บนพอร์ต `5432`
   - สร้างฐานข้อมูลชื่อ `app_db`
   - ตั้งค่า Connection String ใน `utils/db.mjs`

3. **เริ่มรัน Server:**
   ```bash
   npm run dev
   ```
   Server จะทำงานบนพอร์ต `http://localhost:4000`

---

## 🧪 Testing with Postman
สามารถนำไฟล์ `postman_collection.json` ในรากของโปรเจกต์ นำไป Import เข้า Postman เพื่อทดสอบ API ทั้งหมดได้ทันที 🚀
