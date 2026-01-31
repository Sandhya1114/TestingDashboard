# Role-Based Access Control (RBAC) System

A professional full-stack RBAC system built with **Next.js**, **Node.js**, **Prisma**, **PostgreSQL**, **Redis**, and **Docker**.

## 🎯 Features

- **Four Role Types**: SUPER_ADMIN, ADMIN, USER, NORMAL
- **Permission-Based Access Control**: Granular permissions for each role
- **JWT Authentication**: Secure token-based authentication
- **Redis Caching**: Session management and token blacklisting
- **Professional Dashboard**: Clean, responsive UI with role-based views
- **Docker Support**: Complete containerization with Docker Compose

## 🏗️ Tech Stack

### Backend
- Node.js + Express
- Prisma ORM
- PostgreSQL
- Redis
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- Next.js 14
- React 18
- Axios for API calls
- CSS Modules for styling

### DevOps
- Docker & Docker Compose
- Multi-container setup

## 📁 Project Structure

```
rbac-system/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   │   ├── prisma.js
│   │   │   └── redis.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── userController.js
│   │   │   └── dashboardController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   └── dashboardRoutes.js
│   │   └── server.js
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── pages/
│   │   ├── index.js
│   │   ├── login.js
│   │   └── dashboard.js
│   ├── styles/
│   │   ├── globals.css
│   │   ├── Login.module.css
│   │   └── Dashboard.module.css
│   ├── utils/
│   │   └── api.js
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)

### Installation & Setup

1. **Clone the repository** (or use the provided files)

2. **Set up environment variables**
```bash
cd backend
cp .env.example .env
```

3. **Start with Docker Compose**
```bash
# From the root directory
docker-compose up -d
```

This will start:
- PostgreSQL (port 5432)
- Redis (port 6379)
- Backend API (port 5000)
- Frontend (port 3000)

4. **Run database migrations**
```bash
docker-compose exec backend npx prisma migrate dev --name init
```

5. **Seed the database**
```bash
docker-compose exec backend node prisma/seed.js
```

6. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 👤 Test Accounts

| Email | Password | Role |
|-------|----------|------|
| superadmin@example.com | password123 | SUPER_ADMIN |
| admin@example.com | password123 | ADMIN |
| user@example.com | password123 | USER |
| normal@example.com | password123 | NORMAL |

## 🔐 Roles & Permissions

### SUPER_ADMIN
- Full system access
- All permissions enabled
- Can manage all users and roles

### ADMIN
- Create, read, and update users
- View dashboard and reports
- Manage content
- Cannot delete users or manage roles

### USER
- Read user information
- View dashboard
- Limited access

### NORMAL
- View dashboard only
- Minimal permissions

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register    - Register new user
POST   /api/auth/login       - User login
POST   /api/auth/logout      - User logout
GET    /api/auth/profile     - Get user profile
```

### Users
```
GET    /api/users            - Get all users
GET    /api/users/:id        - Get user by ID
PUT    /api/users/:id        - Update user
DELETE /api/users/:id        - Delete user
PATCH  /api/users/:id/password - Change password
```

### Dashboard
```
GET    /api/dashboard/stats       - Get dashboard statistics
GET    /api/dashboard/permissions - Get user permissions
```

## 🛠️ Development

### Run locally without Docker

**Backend:**
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
node prisma/seed.js
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

### Database Management

**View database:**
```bash
docker-compose exec backend npx prisma studio
```

**Create migration:**
```bash
docker-compose exec backend npx prisma migrate dev --name migration_name
```

**Reset database:**
```bash
docker-compose exec backend npx prisma migrate reset
```

## 🎨 Dashboard Features

- **Overview Tab**: User statistics and role distribution
- **All Users Tab**: Complete user list with filtering
- **Recent Users Tab**: Latest registered users
- **Role-based UI**: Different views based on user role
- **Responsive Design**: Works on all screen sizes

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcryptjs
- Token blacklisting with Redis
- Session management
- Role-based access control
- Permission checks on all routes

## 📝 Environment Variables

**Backend (.env):**
```env
DATABASE_URL=postgresql://admin:admin123@postgres:5432/rbac_db
REDIS_URL=redis://redis:6379
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
NODE_ENV=development
PORT=5000
```

**Frontend:**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## 🧪 Testing the System

1. **Login** with any test account
2. **View dashboard** stats based on your role
3. **Navigate** between different tabs
4. **Check permissions** - try accessing features based on role
5. **Logout** and login with different role to see changes

## 📦 Docker Commands

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild containers
docker-compose up -d --build

# Remove all data
docker-compose down -v
```

## 🤝 Best Practices Implemented

- Separation of concerns (MVC pattern)
- Environment-based configuration
- Secure password handling
- Token-based authentication
- Centralized error handling
- Input validation
- Clean code structure
- Modular CSS with separate files
- Docker containerization

## 📄 License

MIT License - Free to use for your interview and projects.


