# E-Voting System - Setup Guide

## Quick Start

### 1. Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - Install locally or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/evoting
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars
NODE_ENV=development
```

**Important**: Change the `JWT_SECRET` to a strong, random string in production!

4. Make sure MongoDB is running:
   - If using local MongoDB: Start MongoDB service
   - If using MongoDB Atlas: Update `MONGODB_URI` in `.env` with your connection string

5. Create an admin user (optional):
```bash
npm run create-admin
```

This will create an admin user with:
- Email: `admin@evoting.com`
- Password: `admin123`
- Government ID: `ADMIN001`

**Change the password immediately after first login!**

6. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. (Optional) Create a `.env` file in the `frontend` directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## Testing the Application

### As a Voter:

1. Go to `http://localhost:3000`
2. Click "Register to Vote"
3. Fill in the registration form:
   - Name
   - Email (must be unique)
   - Government ID (must be unique)
   - Password (minimum 6 characters)
4. After registration, you'll be logged in and redirected to the voting dashboard
5. Select a candidate and click "Cast Vote"
6. You can only vote once!

### As an Admin:

1. Login with admin credentials (created via `npm run create-admin`)
2. Access the Admin Dashboard to:
   - View real-time election results with charts
   - See all registered voters and their voting status
   - Add, edit, or delete candidates/parties

## Troubleshooting

### MongoDB Connection Issues

- **Error: "MongoServerError: connect ECONNREFUSED"**
  - Make sure MongoDB is running
  - Check if the `MONGODB_URI` in `.env` is correct
  - For local MongoDB, ensure the service is started

### Port Already in Use

- **Backend (Port 5000)**: Change `PORT` in `backend/.env`
- **Frontend (Port 3000)**: React will automatically suggest an alternative port

### CORS Issues

- The backend has CORS enabled for `http://localhost:3000`
- If using a different frontend URL, update CORS settings in `backend/server.js`

### JWT Token Issues

- Make sure `JWT_SECRET` in `.env` is set
- Tokens expire after 7 days (configurable in `backend/routes/auth.js`)

## Project Structure

```
Project/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Authentication middleware
│   ├── scripts/         # Utility scripts
│   ├── server.js        # Main server file
│   └── package.json
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context (Auth)
│   │   ├── services/    # API service
│   │   └── App.js       # Main app component
│   └── package.json
└── README.md
```

## Security Notes

1. **Passwords**: All passwords are hashed using bcryptjs
2. **Government IDs**: Stored as plain text in this demo. In production, use encryption at rest
3. **JWT Tokens**: Used for authentication, stored in localStorage
4. **One Vote Per User**: Enforced at both application and database levels
5. **Input Validation**: All endpoints use express-validator

## API Endpoints

### Public Endpoints
- `POST /api/auth/register` - Register new voter
- `POST /api/auth/login` - Login user
- `GET /api/candidates` - Get all candidates

### Protected Endpoints (Require JWT)
- `POST /api/vote` - Cast a vote
- `GET /api/admin/results` - Get results (Admin only)
- `GET /api/admin/voters` - Get voters list (Admin only)
- `POST /api/candidates` - Add candidate (Admin only)
- `PUT /api/candidates/:id` - Update candidate (Admin only)
- `DELETE /api/candidates/:id` - Delete candidate (Admin only)

## Next Steps

1. **Create Candidates**: Login as admin and add candidates/parties
2. **Register Voters**: Users can register themselves
3. **Start Voting**: Voters can cast their votes
4. **Monitor Results**: Admins can view real-time results

## Production Deployment

Before deploying to production:

1. Change all default passwords and secrets
2. Use environment variables for all sensitive data
3. Enable HTTPS
4. Set up proper MongoDB authentication
5. Implement rate limiting
6. Add logging and monitoring
7. Consider encrypting government IDs at rest
8. Set up proper backup strategies
9. Review and harden security settings

## Support

For issues or questions, check the code comments or review the README.md file.

