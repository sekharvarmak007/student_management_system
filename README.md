<<<<<<< HEAD
# 🎓 Student Management System

A **production-ready, full-stack** Student Management System built with Java 21 + Spring Boot 3 backend and React 18 + TypeScript frontend.

---

## 🏗️ Architecture

```
student_record/
├── backend/                    # Maven multi-module Spring Boot
│   ├── sms-repository/         # JPA entities, repositories, Flyway migrations
│   ├── sms-security/           # JWT, Spring Security
│   ├── sms-service/            # Business logic, Redis caching, MapStruct
│   └── sms-api/                # REST controllers, OpenAPI, Spring Boot entry point
├── frontend/                   # React 18 + TypeScript + Vite
└── docker-compose.yml          # MySQL 8 + Redis + App stack
```

---

## 🚀 Quick Start

### Prerequisites
- Java 21+
- Maven 3.9+
- Node 20+
- Docker Desktop

### 1. Clone and configure
```bash
cp .env.example .env
# Edit .env with your secrets
```

### 2. Start infrastructure
```bash
docker-compose up -d mysql redis
```

### 3. Start backend
```bash
cd backend
mvn spring-boot:run -pl sms-api -am
```

### 4. Start frontend
```bash
cd frontend
npm install
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080
- **Swagger UI**: http://localhost:8080/swagger-ui.html

---

## 🔑 Default Credentials

| Role    | Username | Password    |
|---------|----------|-------------|
| Admin   | `admin`  | `Admin@123` |
| Teacher | `teacher1` | `Teacher@123` |

---

## 🌟 Features

### Backend
- ✅ JWT authentication (access + refresh tokens)
- ✅ Role-based access control (ADMIN, TEACHER, STUDENT)
- ✅ Spring Security + stateless JWT
- ✅ Redis caching with per-cache TTL
- ✅ Flyway database migrations
- ✅ Soft deletes on all entities
- ✅ Pagination, sorting, full-text search
- ✅ Global exception handler with structured errors
- ✅ OpenAPI / Swagger documentation
- ✅ Multipart file upload for profile photos
- ✅ Automatic letter grade + GPA calculation

### Frontend
- ✅ React 18 + TypeScript + Vite
- ✅ TailwindCSS with dark mode
- ✅ React Query (TanStack Query v5) for server state
- ✅ Axios with automatic token refresh interceptor
- ✅ React Hook Form + Zod validation
- ✅ React Router v6 with role-protected routes
- ✅ Recharts analytics dashboards
- ✅ DataTable with search, sort, pagination, loading skeletons
- ✅ Toast notifications
- ✅ Confirmation dialogs for destructive actions
- ✅ Responsive (mobile, tablet, desktop)

### Modules
1. 🔐 Authentication — login, logout, token refresh, forgot password
2. 👨‍🎓 Students — CRUD, profile photo, search/filter
3. 📚 Courses — create, assign teacher, manage status
4. 📋 Enrollment — enroll/drop, capacity check, history
5. ✅ Attendance — daily marking, bulk mark, summary reports
6. 🏆 Grades — enter grades, auto-calculate GPA, grade letters
7. 📊 Analytics — charts for enrollment, attendance, grade distribution
8. 📄 Reports — PDF & Excel export

---

## 🐳 Full Docker Stack

```bash
cp .env.example .env
docker-compose up --build
```

- Frontend: http://localhost:80
- Backend: http://localhost:8080

---

## 🧪 Tests

```bash
# Backend unit tests
cd backend && mvn test

# Backend integration tests (requires Docker for Testcontainers)
cd backend && mvn verify

# Frontend type check
cd frontend && npm run build
```

---

## 📡 Key API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/login` | Login |
| POST | `/api/v1/auth/refresh` | Refresh token |
| GET | `/api/v1/students?search=&page=0&size=20` | List students |
| POST | `/api/v1/students` | Create student |
| GET | `/api/v1/analytics/dashboard` | Dashboard data |
| POST | `/api/v1/attendance/bulk` | Bulk attendance |
| GET | `/api/v1/grades/gpa/student/{id}` | Get student GPA |

Full documentation at `/swagger-ui.html` when running.

---

## 🔧 Environment Variables

See `.env.example` for all configurable values.

| Variable | Default | Description |
|----------|---------|-------------|
| `MYSQL_DATABASE` | `sms_db` | MySQL database name |
| `JWT_SECRET` | *(change this!)* | JWT signing secret (256-bit) |
| `JWT_EXPIRATION` | `900000` | Access token TTL (ms) — 15 min |
| `JWT_REFRESH_EXPIRATION` | `604800000` | Refresh token TTL (ms) — 7 days |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173` | Allowed CORS origins |
=======
# student_management_system
>>>>>>> 47edd346114db6d1977509d51df1ca6ae95dd3fa
