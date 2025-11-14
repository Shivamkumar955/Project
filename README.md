# Secure E-Voting System

A full-stack secure e-voting system built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- **User Authentication**: JWT-based secure authentication
- **Voter Registration**: Secure registration with email and government ID validation
- **One Vote Per User**: Database and application-level constraints prevent double voting
- **Admin Dashboard**: Real-time results, voter management, and candidate management
- **Data Anonymity**: Votes are anonymous - results don't reveal individual voting choices
- **Security**: Password hashing with bcrypt, input validation, and secure API endpoints

## Project Structure

```
Project/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Candidate.js
│   │   └── Vote.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── candidates.js
│   │   ├── vote.js
│   │   └── admin.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/evoting
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

4. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new voter
- `POST /api/auth/login` - Login user

### Candidates
- `GET /api/candidates` - Get all candidates
- `POST /api/candidates` - Add candidate (Admin only)
- `PUT /api/candidates/:id` - Update candidate (Admin only)
- `DELETE /api/candidates/:id` - Delete candidate (Admin only)

### Voting
- `POST /api/vote` - Cast a vote (requires authentication)

### Admin
- `GET /api/admin/results` - Get election results (Admin only)
- `GET /api/admin/voters` - Get voter list and statistics (Admin only)

## Database Models

### User
- `_id`: ObjectId
- `name`: String
- `email`: String (unique)
- `governmentID`: String (hashed, unique)
- `password`: String (hashed)
- `hasVoted`: Boolean (default: false)
- `role`: String ('voter' or 'admin')

### Candidate
- `_id`: ObjectId
- `name`: String
- `partyName`: String
- `symbolUrl`: String
- `voteCount`: Number (default: 0)

### Vote
- `_id`: ObjectId
- `user`: ObjectId (ref: User)
- `candidate`: ObjectId (ref: Candidate)
- `timestamp`: Date

## Security Features

1. **Password Hashing**: Uses bcryptjs with salt rounds
2. **Government ID Hashing**: Government IDs are hashed for privacy
3. **JWT Authentication**: Secure token-based authentication
4. **One Vote Per User**: 
   - Application-level check (`hasVoted` flag)
   - Database-level unique constraint on Vote.user
5. **Input Validation**: Express-validator for all endpoints
6. **Data Anonymity**: Vote records exist for audit but results don't reveal individual choices

## Creating an Admin User

To create an admin user, you can use MongoDB directly or create a script:

```javascript
// In MongoDB shell or a script
db.users.insertOne({
  name: "Admin User",
  email: "admin@example.com",
  governmentID: "hashed_id_here",
  password: "hashed_password_here",
  role: "admin",
  hasVoted: false
});
```

Or use the registration endpoint and manually update the role in the database.

## Notes

- The voting dashboard is only accessible once per user
- Admin dashboard shows real-time results with charts
- All sensitive data (passwords, government IDs) are hashed
- The system prevents double voting at multiple levels

## License

ISC

