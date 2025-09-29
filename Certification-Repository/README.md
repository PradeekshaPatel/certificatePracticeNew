# Employee Certification Submission Portal

A full-stack web application for employees to submit professional certifications with admin review capabilities.

## Project Structure

```
Certification-Repository/
├── Frontend/          # React app (Employee portal)
├── Backend/           # Node.js/Express API
└── Admin/            # React app (Admin portal)
```

## Quick Start

### 1. Backend Setup
   ```bash
cd Certification-Repository/Backend
npm install
npm run dev
   ```
- Runs on: http://localhost:5000
- Database: MongoDB Atlas
- API docs: See Backend/README.md

### 2. Frontend Setup (Employee Portal)
   ```bash
cd Certification-Repository/Frontend
   npm install
npm run dev
   ```
- Runs on: http://localhost:5173

### 3. Admin Setup (Admin Portal)
   ```bash
cd Certification-Repository/Admin
npm install
   npm run dev
   ```
- Runs on: http://localhost:5174

## Features

### Employee Portal (Frontend)
- Submit certification details
- Upload certificate files
- View personal submissions
- Search and filter certifications

### Admin Portal (Admin)
- Dashboard with statistics
- Review all submissions
- Approve/reject certifications
- Search and filter management

### Backend API
- JWT authentication
- File upload handling
- MongoDB integration
- Role-based access control

## Database Connection

The backend is configured to use MongoDB Atlas:
```
mongodb+srv://pradeekshapatel27:Krishna@143@@@cluster0.1p9pswf.mongodb.net/cert_repo
```

## Environment Configuration

### Backend (.env)
```
PORT=5000
NODE_ENV=development
ATLAS_URI=mongodb+srv://pradeekshapatel27:Krishna@143@@@cluster0.1p9pswf.mongodb.net/cert_repo
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Certifications (Employee)
- `POST /api/certifications` - Submit certification
- `GET /api/certifications` - List user's certifications
- `GET /api/certifications/:id` - Get specific certification

### Admin
- `GET /api/certifications/admin/all` - List all certifications
- `PATCH /api/certifications/admin/:id/status` - Update certification status

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Admin**: React, Vite, CSS3
- **Backend**: Node.js, Express, MongoDB, JWT
- **Database**: MongoDB Atlas

## Development

1. Start all three services:
```bash
   # Terminal 1 - Backend
   cd Backend && npm run dev
   
   # Terminal 2 - Frontend  
   cd Frontend && npm run dev
   
   # Terminal 3 - Admin
   cd Admin && npm run dev
   ```

2. Access applications:
   - Employee Portal: http://localhost:5173
   - Admin Portal: http://localhost:5174
   - API: http://localhost:5000

## Admin User Creation

Create an admin user via API:
   ```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@company.com", 
    "password": "admin123",
    "employeeId": "ADMIN001",
    "role": "admin"
  }'
```

## Notes

- All three applications are configured to work together
- CORS is configured for both Frontend and Admin origins
- File uploads are stored locally (consider cloud storage for production)
- JWT tokens are used for authentication across all apps