# Admin Portal

Admin interface for the Employee Certification Submission Portal.

## Setup

1. Install dependencies:
   ```bash
   cd Certification-Repository/Admin
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Access at: http://localhost:5174

## Features

- **Dashboard**: Overview of certification statistics
- **Certification Management**: View, approve, and reject submissions
- **Search & Filter**: Find certifications by name, type, or status
- **Admin Authentication**: Secure login for admin users only

## API Connection

The admin portal connects to the backend API at `http://localhost:5000` via proxy configuration in `vite.config.js`.

## Admin User Setup

To create an admin user, use the backend API:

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

## Environment

- Frontend: http://localhost:5173
- Admin: http://localhost:5174  
- Backend: http://localhost:5000
- Database: MongoDB Atlas

## Tech Stack

- React 18
- Vite
- React Router
- Axios
- CSS3


