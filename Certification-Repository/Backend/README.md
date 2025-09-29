# Employee Certification Submission Portal - Backend

## Tech
- Node.js (Express), MongoDB (Mongoose)
- JWT auth, multer uploads, express-validator, helmet, cors, morgan

## Setup
1. cd Certification-Repository/Backend
2. Copy .env.example to .env and update values
3. Ensure MongoDB is running (local or Atlas)
4. Install deps: npm install
5. Start dev: npm run dev

## Env
- PORT: API port (default 5000)
- MONGODB_URI: Mongo connection string
- JWT_SECRET: Secret for signing tokens
- JWT_EXPIRES_IN: Token TTL (e.g., 7d)

## Scripts
- npm run dev: nodemon src/server.js
- npm start: node src/server.js

## API
Base URL: http://localhost:5000/api

### Auth
- POST /auth/register { name, email, password, employeeId, department?, role? }
- POST /auth/login { email, password }
- GET /auth/me (Bearer token)

### Certifications (Employee)
- POST /certifications
  - Multipart form-data: certificateFile (file optional), fields: certificationName*, issuingOrganization*, dateOfCompletion*(YYYY-MM-DD), expiryDate?, certificationType*, certificateFileUrl?, comments?
- GET /certifications?q=&type=&status=&page=&limit=
- GET /certifications/:id

### Admin
- GET /certifications/admin/all?q=&type=&status=&page=&limit=
- PATCH /certifications/admin/:id/status { status: approved|rejected|pending }

## Folders
- src/models: User, Certification
- src/controllers: authController, certificationController
- src/routes: authRoutes, certificationRoutes
- src/middleware: auth, error handlers
- src/config: db connection
- src/uploads: stored files (served at /uploads)

## Notes
- For production, prefer cloud object storage (e.g., S3) instead of local uploads.
- Ensure strong JWT secret and TLS in production.