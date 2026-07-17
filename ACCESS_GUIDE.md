# TaskNest - Access Guide

## 🚀 Application Status
✅ **Backend Server:** Running on `http://localhost:3000`
✅ **Frontend:** Served from `http://localhost:3000`

---

## 🌐 Access URLs

### Frontend Applications
- **Dashboard:** http://localhost:3000/dashboard.html
- **Login:** http://localhost:3000/login.html
- **Sign Up:** http://localhost:3000/signup.html
- **User Profile:** http://localhost:3000/user-edit.html
- **Home Page:** http://localhost:3000/index.html

### API Endpoints
- **API Base:** http://localhost:3000/api
- **API Swagger Docs:** http://localhost:3000/docs

---

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login and get JWT token

### Tasks
- `GET /api/tasks` - List all tasks (with filtering, sorting)
- `POST /api/tasks` - Create new task
- `GET /api/tasks/{id}` - Get single task
- `PATCH /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

### Projects
- `GET /api/projects` - List all projects (with filtering, sorting)
- `POST /api/projects` - Create new project
- `GET /api/projects/{id}` - Get single project
- `PATCH /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project

### Teams
- `GET /api/teams` - List all teams (with filtering, sorting)
- `POST /api/teams` - Create new team
- `GET /api/teams/{id}` - Get single team
- `PATCH /api/teams/{id}` - Update team
- `DELETE /api/teams/{id}` - Delete team

### Users
- `GET /api/users` - List all users
- `POST /api/users` - Create new user
- `GET /api/users/{id}` - Get single user
- `PATCH /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

---

## 🔐 Authentication

### Getting a JWT Token
1. Sign up or login via `/api/auth/signup` or `/api/auth/login`
2. Receive JWT token in response
3. Add token to request headers: `Authorization: Bearer <token>`

### Query Parameters

#### Tasks
```
GET /api/tasks?search=api&status=In%20Progress&priority=High&sort=created&order=DESC
```
- `search` - Search in title, assignedTo, projectName
- `status` - Filter by status (Pending, In Progress, Review, Blocked, Completed)
- `priority` - Filter by priority (Low, Medium, High, Critical)
- `sort` - Sort by field (created, title, priority, status)
- `order` - Sort order (ASC, DESC)

#### Projects
```
GET /api/projects?search=mobile&status=Active&sort=created&order=DESC
```
- `search` - Search in name, teamName, createdBy
- `status` - Filter by status (Planning, Active, On Hold, Completed, Archived)
- `sort` - Sort by field (created, name, status)
- `order` - Sort order (ASC, DESC)

#### Teams
```
GET /api/teams?search=backend&status=Healthy&sort=created&order=DESC
```
- `search` - Search in teamName, managerName
- `status` - Filter by status (Healthy, Busy, Stable, Archived)
- `sort` - Sort by field (created, name, status)
- `order` - Sort order (ASC, DESC)

---

## 📝 Example API Calls

### Create a Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "title": "Build API endpoint",
    "assignedTo": "John Doe",
    "priority": "High",
    "status": "In Progress",
    "projectName": "Backend Service",
    "description": "Create REST API for user authentication"
  }'
```

### Update a Task
```bash
curl -X PATCH http://localhost:3000/api/tasks/123 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "status": "Completed",
    "priority": "Medium"
  }'
```

### Delete a Task
```bash
curl -X DELETE http://localhost:3000/api/tasks/123 \
  -H "Authorization: Bearer <token>"
```

### List Tasks with Filters
```bash
curl -X GET 'http://localhost:3000/api/tasks?search=api&status=In%20Progress&priority=High&sort=created&order=DESC' \
  -H "Authorization: Bearer <token>"
```

---

## 🎨 Frontend Features

### Dashboard (dashboard.html)
**Sections:**
1. **Tasks** - Full table with inline filtering, search, status/priority filters
2. **Projects** - Table with progress bars and status indicators
3. **Teams** - Table with member count and manager info

**Features:**
- Real-time inline filtering (instant, no API call)
- Create/Edit modals with form validation
- Delete confirmation dialogs
- Status and priority color coding
- Light/Dark theme toggle
- Responsive design (desktop/tablet/mobile)
- Sort by field with API integration

### Filters
- **Search** - Text search (instant, in-memory filtering)
- **Status Filter** - Predefined status options
- **Priority Filter** - Predefined priority options (Tasks only)
- **Sort Field** - Select which field to sort by
- **Sort Order** - Ascending or Descending

---

## 🧪 Testing

### Manual Testing Checklist
- [ ] Create a new task via modal
- [ ] Edit existing task and see changes
- [ ] Delete task with confirmation
- [ ] Search for tasks by title
- [ ] Filter tasks by status
- [ ] Filter tasks by priority
- [ ] Sort tasks by different fields
- [ ] Create a new project
- [ ] Create a new team
- [ ] Test light/dark theme toggle
- [ ] Test responsive design on mobile
- [ ] Test table horizontal scrolling on tablet

### Automated Testing
See `TESTING_GUIDE.md` for 30+ comprehensive test cases

---

## 🌙 Theme Options
- **Light Mode** - Professional light theme for daytime work
- **Dark Mode** - Easy on eyes for evening work
- Theme toggle in top-right corner of dashboard

---

## 📱 Responsive Design

### Desktop (1920x1080)
- All table columns visible
- Optimal layout and spacing
- Smooth animations

### Tablet (768x1024)
- Horizontal table scrolling
- 2-column form layouts
- Touch-friendly buttons (44x44px)

### Mobile (375x667)
- Single-column stacked forms
- Full-width inputs and buttons
- Horizontal table scroll
- Touch-optimized buttons

---

## 🔧 Backend Information

### Server Details
- **Framework:** NestJS
- **Port:** 3000
- **API Prefix:** /api
- **Documentation:** http://localhost:3000/docs (Swagger)

### Database
- **Type:** PostgreSQL (or configured in .env)
- **ORM:** TypeORM

### Modules
- **Auth Module** - JWT authentication
- **Tasks Module** - Task management
- **Projects Module** - Project management
- **Teams Module** - Team management
- **Users Module** - User management
- **Redis Module** - Caching

### Security
- CORS enabled
- Helmet middleware for security headers
- JWT authentication on protected routes
- Input validation and sanitization
- Rate limiting (Throttler)

---

## ⚙️ Environment Configuration

Check `.env` file for configuration:
```env
PORT=3000
NODE_ENV=development
API_PREFIX=api
DATABASE_URL=postgresql://user:password@localhost:5432/tasknest
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_jwt_secret
JWT_EXPIRATION=7d
```

---

## 📊 Data Models

### Task
- `id` - Unique identifier
- `title` - Task title
- `assignedTo` - Person assigned to task
- `priority` - Low/Medium/High/Critical
- `status` - Pending/In Progress/Review/Blocked/Completed
- `projectName` - Associated project
- `assignedBy` - Person who assigned the task
- `description` - Task description
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

### Project
- `id` - Unique identifier
- `name` - Project name
- `teamName` - Associated team
- `priority` - Low/Medium/High/Critical
- `status` - Planning/Active/On Hold/Completed/Archived
- `createdBy` - Creator name
- `deadline` - Project deadline
- `description` - Project description
- `progressPercentage` - Completion percentage (0-100)
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

### Team
- `id` - Unique identifier
- `teamName` - Team name
- `managerName` - Team manager
- `memberCount` - Number of members
- `status` - Healthy/Busy/Stable/Archived
- `description` - Team description
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

---

## 🚀 Getting Started

1. **Access Dashboard**
   - Go to http://localhost:3000/dashboard.html
   - Login with your credentials
   - Start creating tasks, projects, and teams

2. **Create First Task**
   - Click "+ Add Task" button
   - Fill in task details
   - Click "Save Task"
   - Task appears in table immediately

3. **Test Filtering**
   - Type in search box to filter tasks
   - Select status filter to see specific tasks
   - Try different sort orders

4. **Edit & Delete**
   - Click edit icon to modify task/project/team
   - Click delete icon to remove item
   - Confirm deletion in modal

5. **Check API Docs**
   - Visit http://localhost:3000/docs
   - Explore all available endpoints
   - Test API calls directly from Swagger UI

---

## 🐛 Troubleshooting

### Backend Not Starting
- Check if port 3000 is available
- Verify `.env` file configuration
- Check database connection

### Frontend Not Loading
- Ensure backend is running on port 3000
- Check browser console for errors
- Clear browser cache (Ctrl+Shift+Delete)

### API Calls Failing
- Verify JWT token is valid
- Check Authorization header format: `Bearer <token>`
- Review API response in Network tab

### Database Issues
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Review migration status

---

## 📞 Support

For issues or questions:
1. Check `TESTING_GUIDE.md` for test cases
2. Review `IMPLEMENTATION_SUMMARY.md` for technical details
3. Check API documentation at http://localhost:3000/docs
4. Review code comments in relevant modules

---

**Application Ready for Testing!** 🎉
