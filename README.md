# Task Management Application

A full-stack task management application built with React, FastAPI, and PostgreSQL, all running in Docker containers.

## 🚀 Features

- ✅ Create, read, update, and delete tasks
- ✅ Task status management (Pending, In Progress, Completed)
- ✅ Responsive and modern UI with Tailwind CSS
- ✅ Real-time task updates
- ✅ RESTful API with FastAPI
- ✅ PostgreSQL database with persistent storage
- ✅ Docker containerization for easy deployment

## 🏗️ Architecture

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  Frontend  │    │   FastAPI   │    │ PostgreSQL  │
│   (React)  │◄──►│   Backend   │◄──►│  Database   │
│   Port 3000│    │  Port 8000  │    │  Port 5432  │
└─────────────┘    └─────────────┘    └─────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Axios** for API communication
- **React Hook Form** for form handling

### Backend
- **FastAPI** (Python 3.11+)
- **SQLAlchemy** ORM
- **Pydantic** for data validation
- **PostgreSQL** database

### Infrastructure
- **Docker** & **Docker Compose**
- **Multi-service orchestration**
- **Environment-based configuration**

## 📁 Project Structure

```
app3tier/
├── frontend/           # React frontend application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API services
│   │   ├── types/         # TypeScript types
│   │   └── App.tsx        # Main application
│   ├── Dockerfile
│   └── package.json
├── backend/            # FastAPI backend application
│   ├── main.py         # FastAPI application
│   ├── models.py       # Database models
│   ├── schemas.py      # Pydantic schemas
│   ├── crud.py         # CRUD operations
│   ├── database.py     # Database configuration
│   ├── requirements.txt # Python dependencies
│   └── Dockerfile
├── docker-compose.yml  # Multi-service orchestration
├── env.example         # Environment variables template
└── README.md           # This file
```

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- Git (for cloning the repository)

### 1. Clone and Setup
```bash
git clone <repository-url>
cd app3tier
```

### 2. Environment Configuration
```bash
# Copy environment template
cp env.example .env

# Edit .env file with your preferred values (optional)
# The default values will work for local development
```

### 3. Run the Application
```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

### 4. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 🔧 Development

### Running in Development Mode
The application is configured with hot-reload for both frontend and backend:

```bash
# Start services
docker-compose up

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Backend Development
```bash
# Access backend container
docker-compose exec backend bash

# Install new dependencies
pip install package-name

# Update requirements.txt
pip freeze > requirements.txt
```

### Frontend Development
```bash
# Access frontend container
docker-compose exec frontend bash

# Install new dependencies
npm install package-name

# Update package.json dependencies manually
```

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks` | List all tasks |
| `POST` | `/api/tasks` | Create new task |
| `GET` | `/api/tasks/{id}` | Get task by ID |
| `PUT` | `/api/tasks/{id}` | Update task |
| `DELETE` | `/api/tasks/{id}` | Delete task |
| `PATCH` | `/api/tasks/{id}/status` | Update task status |

### Task Schema
```json
{
  "id": 1,
  "title": "Task Title",
  "description": "Task description",
  "status": "pending|in_progress|completed",
  "created_at": "2024-01-01T00:00:00",
  "updated_at": "2024-01-01T00:00:00"
}
```

## 🐳 Docker Commands

### Useful Commands
```bash
# Build and start services
docker-compose up --build

# Start services in background
docker-compose up -d

# View running services
docker-compose ps

# View logs
docker-compose logs -f [service-name]

# Stop services
docker-compose down

# Remove volumes (database data)
docker-compose down -v

# Rebuild specific service
docker-compose build [service-name]

# Restart specific service
docker-compose restart [service-name]
```

### Service Management
```bash
# Start only database
docker-compose up db

# Start backend and database
docker-compose up db backend

# Start all services
docker-compose up
```

## 🧪 Testing

### Backend Testing
```bash
# Access backend container
docker-compose exec backend bash

# Run tests (when implemented)
pytest

# Check API health
curl http://localhost:8000/
```

### Frontend Testing
```bash
# Access frontend container
docker-compose exec frontend bash

# Run tests (when implemented)
npm test

# Build for production
npm run build
```

## 🔍 Troubleshooting

### Common Issues

#### 1. Port Already in Use
```bash
# Check what's using the port
lsof -i :3000
lsof -i :8000
lsof -i :5432

# Kill the process or change ports in docker-compose.yml
```

#### 2. Database Connection Issues
```bash
# Check database logs
docker-compose logs db

# Restart database service
docker-compose restart db

# Check database connectivity
docker-compose exec backend python -c "from database import engine; print(engine.execute('SELECT 1').fetchone())"
```

#### 3. Frontend Build Issues
```bash
# Clear node_modules and reinstall
docker-compose exec frontend rm -rf node_modules package-lock.json
docker-compose exec frontend npm install

# Rebuild frontend service
docker-compose build frontend
```

#### 4. Permission Issues
```bash
# Fix file permissions
sudo chown -R $USER:$USER .

# Or run docker-compose with sudo
sudo docker-compose up
```

### Logs and Debugging
```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs frontend
docker-compose logs backend
docker-compose logs db

# Follow logs in real-time
docker-compose logs -f

# View container status
docker-compose ps
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://postgres:password@db:5432/taskapp` |
| `POSTGRES_DB` | Database name | `taskapp` |
| `POSTGRES_USER` | Database user | `postgres` |
| `POSTGRES_PASSWORD` | Database password | `password` |
| `SECRET_KEY` | Backend secret key | `your-secret-key-here` |
| `REACT_APP_API_URL` | Frontend API URL | `http://localhost:8000` |

## 🚀 Production Deployment

### Production Considerations
1. **Security**: Change default passwords and secret keys
2. **SSL/TLS**: Add reverse proxy with HTTPS
3. **Monitoring**: Add health checks and logging
4. **Backup**: Implement database backup strategy
5. **Scaling**: Use Docker Swarm or Kubernetes for scaling

### Environment File
```bash
# Production environment
cp env.example .env.prod
# Edit .env.prod with production values
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Review the logs: `docker-compose logs`
3. Check the API documentation: http://localhost:8000/docs
4. Open an issue with detailed error information

## 🎯 Roadmap

- [ ] User authentication and authorization
- [ ] Task categories and tags
- [ ] Due dates and reminders
- [ ] File attachments
- [ ] Task sharing and collaboration
- [ ] Mobile app
- [ ] Advanced reporting and analytics
- [ ] Email notifications
- [ ] API rate limiting
- [ ] Comprehensive test coverage

---

**Happy Task Managing! 🎉**
