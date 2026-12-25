# DevTrack – Personal Portfolio & Coding Tracker

DevTrack is a full-stack web application that combines a personal developer portfolio, coding progress tracker, and project management dashboard. It helps developers showcase their professional profile, track DSA practice, manage projects, and monitor coding progress through interactive dashboards.

## Live Demo

- **Frontend:** https://devtra.netlify.app
- **Backend API:** https://devtrack-api-h5dj.onrender.com
- **GitHub Repository:** https://github.com/Rashmi92-ha/devtrack-portfolio

## Key Features

### Authentication & Security
- User registration and login.
- JWT-based authentication and authorization.
- Access and refresh token management.
- Secure refresh-token rotation and logout.
- Role-based access control for Admin and User.

### Personal Portfolio
- Professional developer profile.
- Technical skills showcase.
- Project portfolio.
- Resume download.

### Coding Tracker
- Track DSA problems and coding progress.
- Organize problems by topic and difficulty.
- Monitor problem-solving status.
- View coding statistics and progress dashboards.

### Project Management
- Create and manage projects.
- Track project progress and status.
- Showcase development projects.

### GitHub Integration
- Fetch GitHub profile information.
- Display GitHub repositories.

### Admin Dashboard
- View application statistics.
- Analyze users, problems and projects.
- Visualize analytics through charts.
- Search and manage users.
- Promote users and manage roles.

### API Documentation & Monitoring
- Interactive API documentation using Swagger.
- Health-check endpoint.
- Structured application logging using Winston.
- Centralized error handling.
- Request logging and response-time monitoring.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, JavaScript, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| API Documentation | Swagger / OpenAPI |
| Testing | Jest, Supertest, MongoDB Memory Server |
| Logging | Winston |
| External Integration | GitHub REST API |
| Deployment | Netlify, Render, MongoDB Atlas |

## Project Structure

```text
devtrack/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── routes/
│   │   ├── context/
│   │   └── services/
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   ├── tests/
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites
- Node.js
- npm
- MongoDB database

### 1. Clone the Repository

```bash
git clone https://github.com/Rashmi92-ha/devtrack-portfolio.git
cd devtrack
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file with the required environment variables:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Configure the frontend environment variable:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

### 4. Run Backend Tests

```bash
cd server
npm test
```

The backend test suite covers authentication, admin APIs and health checks.

## API Documentation

Once the backend is running, access Swagger documentation at:

`http://localhost:5000/api-docs`

## Testing

Automated backend testing is implemented using Jest and Supertest.

Current test coverage includes:
- Authentication APIs.
- Admin authorization and user management.
- Health-check API.
- Refresh-token lifecycle.

**Current result: 18 tests passing across 3 test suites.**

## Demo Credentials

You can explore DevTrack using the demo account.

### Admin Account
- Email: rashmi.dev@example.com
- Password: DevTrack@2026

### User Account
- Email: testdev@gmail.com
- Password: Test@123

Note: These are demo accounts intended only for exploring the application.

## Future Enhancements

- Frontend automated testing.
- Performance optimization and route-based code splitting.
- Additional coding analytics and visualizations.

## Author

**Rashmi K S**

Full-Stack Developer | React | JavaScript | Angular | Node.js

GitHub: https://github.com/Rashmi92-ha

---

*Built to showcase full-stack development skills and track continuous learning and coding progress.*
