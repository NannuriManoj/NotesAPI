# Notes API

> A production-structured REST API built with **Fastify**, **Zod**, and **JWT** — implementing Authentication, Authorization, Validation, and a clean 3-layer architecture. Built with in-memory array storage, ready to swap to PostgreSQL + Prisma.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Fastify | Web framework |
| Zod | Schema validation & transformation |
| @fastify/jwt | JWT sign & verify |
| bcrypt | Password hashing |
| TypeScript | Type safety |
| tsx | Run TypeScript directly |

---

## Project Structure

```
src/
├── app.ts                    # App setup — plugins, routes
├── server.ts                 # Server start — port, host
├── controllers/
│   ├── auth.controller.ts    # Handles auth req/res
│   └── notes.controller.ts   # Handles notes req/res
├── services/
│   ├── auth.service.ts       # Auth business logic
│   └── notes.service.ts      # Notes business logic
├── repositories/
│   ├── user.repository.ts    # User data access
│   └── notes.repository.ts   # Notes data access
├── middlewares/
│   ├── authenticate.ts       # JWT verification → 401
│   └── authorize.ts          # Role check → 403
├── schemas/
│   └── auth.schema.ts        # Zod schemas
├── routes/
│   ├── auth.routes.ts        # Auth endpoints
│   └── notes.routes.ts       # Notes endpoints
└── types/
    ├── index.ts              # Shared interfaces
    └── fastify.d.ts          # JWT type augmentation
```

---

## Request Lifecycle

Every request flows through these layers in order:

```
 REQUEST
    │
    ▼
ROUTE          → defines URL, method, schema, preHandlers
    │
    ▼
ZOD SCHEMA     → validates body automatically (bad data rejected here)
    │
    ▼
MIDDLEWARE     → authenticate (JWT verify) → authorize (role check)
    │
    ▼
CONTROLLER     → handles req/res, calls service
    │
    ▼
SERVICE        → business logic (hashing, JWT, rules)
    │
    ▼
REPOSITORY     → data access (array storage → PostgreSQL later)
    │
    ▼
 RESPONSE
```

---

## API Endpoints

### Auth Routes (Public)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login and get JWT token |

### Notes Routes (Protected)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/notes` | Any user | Create a note |
| GET | `/notes/me` | Any user | Get your notes |
| GET | `/notes/all` | Admin only | Get all notes |

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the server

```bash
npm run dev
```

Server runs on `http://localhost:3000`

>  Array storage resets on every server restart. Re-register and re-login after each restart.

---

## Testing the API

Use **Thunder Client** (VS Code) or **Postman**.

> **Important:** Do these steps in order every time you start the server.

---

### Step 1 — Register

```
POST http://localhost:3000/auth/register
Content-Type: application/json
```

```json
{
  "name": "Manoj",
  "email": "manoj@example.com",
  "password": "Password123"
}
```

**Expected response `201`:**
```json
{
  "id": "uuid",
  "name": "Manoj",
  "email": "manoj@example.com",
  "role": "user",
  "createdAt": "2025-01-01T00:00:00.000Z"
}
```

---

### Step 2 — Login

```
POST http://localhost:3000/auth/login
Content-Type: application/json
```

```json
{
  "email": "manoj@example.com",
  "password": "Password123"
}
```

**Expected response `200`:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

>  Copy this token — you'll need it for all protected routes.

---

### Step 3 — Create a Note

```
POST http://localhost:3000/notes
Authorization: Bearer <your token>
Content-Type: application/json
```

```json
{
  "title": "My first note",
  "content": "Auth is working!"
}
```

**Expected response `201`:**
```json
{
  "note": {
    "id": "uuid",
    "title": "My first note",
    "content": "Auth is working!",
    "userId": "your-user-id",
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

---

### Step 4 — Get Your Notes

```
GET http://localhost:3000/notes/me
Authorization: Bearer <your token>
```

**Expected response `200`:**
```json
{
  "notes": [
    {
      "id": "uuid",
      "title": "My first note",
      "content": "Auth is working!",
      "userId": "your-user-id",
      "createdAt": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Step 5 — Test 401 (No Token)

```
GET http://localhost:3000/notes/me
```
*(no Authorization header)*

**Expected response `401`:**
```json
{
  "error": "Unauthorized - please login to continue"
}
```

---

### Step 6 — Test 403 (Admin Route with User Token)

```
GET http://localhost:3000/notes/all
Authorization: Bearer <your token>
```

**Expected response `403`:**
```json
{
  "error": "Forbidden - insufficient permissions"
}
```

> Your role is `user` not `admin` — so this correctly returns 403.

---

### Step 7 — Test Wrong Password

```
POST http://localhost:3000/auth/login
Content-Type: application/json
```

```json
{
  "email": "manoj@example.com",
  "password": "wrongpassword"
}
```

**Expected response `400`:**
```json
{
  "error": "Authentication failed"
}
```

> Generic message — never reveals whether the email exists or the password is wrong.

---

### Step 8 — Test Validation (Bad Data)

```
POST http://localhost:3000/auth/register
Content-Type: application/json
```

```json
{
  "name": "M",
  "email": "not-an-email",
  "password": "weak"
}
```

**Expected response `400`:**
```json
{
  "error": "Validation failed"
}
```

> Rejected by Zod schema before it even reaches the controller.

---

## Security Practices Implemented

### 1. Password Hashing
Passwords are never stored as plain text. bcrypt hashes them before saving:
```
register -> bcrypt.hash(password, 10)   -> store hash
login    -> bcrypt.compare(input, hash) -> verify
```

### 2. Timing Attack Prevention
A `DUMMY_HASH` ensures bcrypt always runs — even for non-existent users. This keeps response times consistent so attackers can't detect valid emails by measuring response speed:
```
user exists     -> bcrypt.compare(input, user.hash)   
user not found  -> bcrypt.compare(input, DUMMY_HASH) 
```

### 3. Generic Error Messages
Login never reveals whether the email exists or the password is wrong:
```
 "User not found"          -> tells attacker the email doesn't exist
 "Incorrect password"      -> tells attacker the email exists
 "Authentication failed"   -> reveals nothing
```

### 4. JWT Best Practices
- Token expires in `1h` — short window limits damage if stolen
- Payload contains only `id`, `email`, `role` — no sensitive data
- Payload is encoded not encrypted — never put passwords in it

### 5. Role-Based Access Control (RBAC)
```
401 Unauthorized  → no token or invalid token    (not authenticated)
403 Forbidden     → valid token, wrong role      (not authorized)
```
Always authenticate first, then authorize — you must know WHO they are before checking WHAT they can do.

### 6. Validation at the Controller Layer
Bad data is rejected at the route level by Zod before it ever reaches business logic:
```
Type validation    → name must be string, age must be number
Syntactic          → email must match format, phone must have country code
Semantic           → date of birth cannot be in the future
Complex            → conditional rules based on other field values
```

---

## HTTP Status Codes

| Code | Meaning | When |
|------|---------|------|
| `200` | OK | Login success, get notes |
| `201` | Created | Register success, note created |
| `400` | Bad Request | Validation fail, wrong password, email exists |
| `401` | Unauthorized | No token, invalid token, expired token |
| `403` | Forbidden | Valid token but wrong role |

---

## JWT Flow

```
LOGIN                          PROTECTED REQUEST
──────────────────             ──────────────────────
reply.jwtSign()                request.jwtVerify()
      │                                │
      ▼                                ▼
{ id, email, role }            decodes payload
      │                                │
      ▼                                ▼
signed with SECRET             verified with SECRET
      │                                │
      ▼                                ▼
sent to client as token        request.user = { id, email, role }
```

---

## Validation Types (via Zod)

| Type | Example | Implemented |
|------|---------|-------------|
| Type | name must be string, age must be number | Done|
| Syntactic | valid email format, phone country code | Done |
| Semantic | date of birth not in the future | Done |
| Complex | conditional rules based on other fields | Done |

---

## What's Next

-  Add PostgreSQL + Prisma — swap array storage for a real database
-  Add refresh tokens — extend sessions without re-login
-  Add rate limiting — prevent brute force attacks
-  Add `.env` — move secrets out of code

---

*Built to learn auth concepts hands-on — not just read about them.*
