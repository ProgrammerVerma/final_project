# Secure Expense Reimbursement System

> **INFO2050 – Systems Development: Computer Security** — Group Project

A full-stack layered web application demonstrating five OWASP Top 10 security categories and all six STRIDE threat types.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite (port 5173) |
| Backend | Node.js + Express (port 5000) |
| Database | MongoDB + Mongoose ODM |
| Auth | JWT (1-day expiry) + bcryptjs (salt 12) |
| Validation | express-validator (server), react-hook-form (client) |
| File Upload | Multer + file-type magic-byte MIME verification |

---

## Architecture

```
Client (React) → REST API (Express) → Middleware Layer → MongoDB
```

- **Layer 1 — Frontend**: All UI, forms, pages. Never touches the database directly.
- **Layer 2 — Backend API**: All business logic and route handling.
- **Layer 3 — Security Middleware**: auth, authorize, validate, rateLimiter, uploadHandler, errorHandler, auditLogger.
- **Layer 4 — Database**: MongoDB with 5 Mongoose collections.

---

## Quick Start

### Prerequisites
- Node.js ≥ 18
- MongoDB running on `localhost:27017`

### 1. Start the server

```bash
cd server
cp .env.example .env
# Edit .env — choose a secure JWT_SECRET
npm run dev
```

### 2. Seed the database (first time only)

```bash
cd server
node seed.js
```

Test accounts created:

| Email | Password | Role |
|---|---|---|
| admin@test.com | password123 | Admin |
| manager@test.com | password123 | Manager |
| employee@test.com | password123 | Employee |

### 3. Start the client

```bash
cd client
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## Security Features

### OWASP Top 10 Coverage

| ID | Category | Implementation |
|---|---|---|
| A01 | Broken Access Control | Server-side ownership checks on every claim route. `authorize()` middleware on all protected routes. Employees cannot access manager or admin endpoints. |
| A03 | Injection | All queries through Mongoose ODM (parameterized). `express-validator` on every input-accepting route. Search params constrained to allowed values. |
| A05 | Security Misconfiguration | CORS locked to `http://localhost:5173`. All secrets via `.env`. Stack traces never exposed in responses. Uploads stored outside web root. |
| A07 | Auth Failures | bcrypt (rounds=12) password hashing. JWT with 1-day expiry. Rate limiting on login (10 req / 15 min / IP). Generic error messages prevent user enumeration. |
| A09 | Security Logging | Every key event written to `auditlogs` collection: login success/failure, claim created, receipt uploaded, approved/rejected, role changed, category created. |

### STRIDE Threat Model

| Threat | Entry Point | Mitigation |
|---|---|---|
| Spoofing | Login form | bcrypt hashing, JWT auth, rate limiting |
| Tampering | Expense submission API | Server-side validation, status changes restricted to managers/admins |
| Repudiation | Manager approval panel | Timestamped audit logs with `reviewedBy` userId always recorded |
| Information Disclosure | Claim detail API / search | Ownership checks on every fetch, role-based route guards |
| Denial of Service | Login / upload APIs | Rate limiting (10/15min), file size limit (5MB), file count limit |
| Elevation of Privilege | Admin routes | Strict RBAC in `authorize.js`, server-side enforcement only |

---

## API Endpoints

| Method | Endpoint | Role | Description |
|---|---|---|---|
| POST | /api/auth/login | Public | Login — returns JWT |
| POST | /api/auth/logout | Authenticated | Logout |
| GET | /api/auth/me | Authenticated | Get current user |
| POST | /api/expenses | Employee | Submit new claim |
| GET | /api/expenses | Employee | Get own claims |
| GET | /api/expenses/search | Employee | Search/filter own claims |
| GET | /api/expenses/:id | Emp/Mgr | Get one claim |
| POST | /api/upload/:claimId | Employee | Upload receipt |
| GET | /api/manager/claims | Manager | Get pending claims |
| PATCH | /api/manager/claims/:id | Manager | Approve or reject |
| GET | /api/admin/users | Admin | Get all users |
| PATCH | /api/admin/users/:id/role | Admin | Update user role |
| GET | /api/admin/categories | Admin | Get categories |
| POST | /api/admin/categories | Admin | Create category |
| GET | /api/admin/logs | Admin | Get audit logs |

---

## Folder Structure

```
secure-expense-app/
├── server/
│   ├── server.js              Entry point
│   ├── seed.js                Database seeder
│   ├── config/                env.js · db.js
│   ├── models/                User · ExpenseClaim · Receipt · Category · AuditLog
│   ├── middleware/            auth · authorize · validate · rateLimiter
│   │                          uploadHandler · errorHandler · auditLogger
│   ├── controllers/           auth · expense · upload · manager · admin
│   ├── routes/                auth · expense · upload · manager · admin
│   ├── utils/                 tokenUtils · fileUtils · logger
│   └── uploads/               Receipt files (not publicly accessible)
└── client/
    └── src/
        ├── services/          api · auth · expense · upload · manager · admin
        ├── context/           AuthContext
        ├── hooks/             useAuth · useExpenses
        ├── utils/             validators · formatters
        ├── components/        auth · layout · expenses · manager · admin · shared
        └── pages/             Login · Dashboard · SubmitExpense · MyClaims
                               Manager · Admin · NotFound
```

---

## Environment Variables

**server/.env**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/secure-expense-app
JWT_SECRET=<replace_with_long_random_string>
JWT_EXPIRES_IN=1d
NODE_ENV=development
UPLOAD_MAX_SIZE_MB=5
ALLOWED_FILE_TYPES=image/jpeg,image/png,application/pdf
```

**client/.env**
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Five Threat Surface Entry Points

1. **Login form** — rate-limited, bcrypt auth, JWT issued on success
2. **Search form** — query params validated server-side, always scoped to own claims
3. **File upload** — two-phase MIME verification (Content-Type + magic bytes), 5MB limit
4. **REST APIs** — JWT auth + RBAC on every protected route, express-validator on all inputs
5. **Admin/Manager panel** — authorize('admin'/'manager') middleware, only accessible to correct roles
