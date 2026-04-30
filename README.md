# 🚀 TeamsLite - Project Management System

**TeamsLite** is a professional MERN stack application designed for efficient team coordination and task tracking. It utilizes a robust Role-Based Access Control (RBAC) system to ensure data security and a personalized experience for every user role.

---

## 🛠 Technical Stack

- **Frontend:** React.js (Vite), React Router DOM, Context API.
- **Backend:** Node.js, Express.js, MongoDB with Mongoose.
- **Security:** JWT Authentication (7-day expiry), Bcrypt password hashing, and Role-Based Middleware.
- **Validation:** Express-Validator for strict API data integrity.

---

## 📂 Folder Structure

### Backend

```text
backend/
├── config/             # db.js (MongoDB Connection)
├── controllers/        # authController.js, taskController.js, teamController.js
├── middleware/         # authMiddleware.js (JWT & RBAC)
├── models/             # Task.js, Team.js, User.js (Schemas)
├── routes/             # authRoutes.js, taskRoutes.js, teamRoutes.js
├── validators/         # authValidator.js, taskValidator.js, teamValidator.js
├── .env                # Environment variables
└── index.js            # Server entry point
```

### Frontend

```text
frontend/
├── src/
│   ├── components/     # Alert, Layout, Navbar, Sidebar, TaskModal, TeamModal
│   ├── context/        # AuthContext.jsx (Global user state)
│   ├── pages/          # Auth, Dashboard, Tasks, Teams
│   ├── utils/          # api.js (Axios instance)
│   ├── App.jsx         # Routing logic
│   └── main.jsx        # App entry point
```

---

## 🔐 Three-Layer Security

1.  **Frontend Validation:** Prevents submission of empty or malformed fields in the UI.
2.  **Express Validator:** Intercepts API requests to ensure strict data types and required fields.
3.  **Schema Validation:** Mongoose models enforce final data integrity before saving to MongoDB.

---

## 👥 Roles & Permissions

| Feature               | Admin | Manager | Employee |
| :-------------------- | :---: | :-----: | :------: |
| **Global Metrics**    |  ✅   |   ❌    |    ❌    |
| **Create Teams**      |  ✅   |   ❌    |    ❌    |
| **Create Tasks**      |  ✅   |   ✅    |    ❌    |
| **View All Tasks**    |  ✅   |   ❌    |    ❌    |
| **Update Own Status** |  ✅   |   ✅    |    ✅    |

---

## 🚦 API Endpoints

### 1. Authentication (`/api/auth`)

| Method | Endpoint  | Description              | Access |
| :----- | :-------- | :----------------------- | :----- |
| POST   | `/signup` | Register a new user      | Public |
| POST   | `/login`  | Authenticate & get token | Public |
| GET    | `/users`  | Get all registered users | Admin  |

### 2. Team Management (`/api/team`)

| Method | Endpoint   | Description                | Access    |
| :----- | :--------- | :------------------------- | :-------- |
| POST   | `/`        | Create a new team          | Admin     |
| GET    | `/teams`   | Get all teams with details | Admin     |
| GET    | `/my-team` | View personal team info    | All Roles |

### 3. Task Management (`/api/task`)

| Method | Endpoint | Description                | Access          |
| :----- | :------- | :------------------------- | :-------------- |
| POST   | `/`      | Create a new task          | Admin / Manager |
| GET    | `/`      | Get filtered tasks by role | All Roles       |
| PATCH  | `/:id`   | Update task status         | All Roles       |

---

## 🏗 Setup & Installation

### 1. Clone the Repository

### 2. Backend Setup

```bash
cd backend
npm install
# Create a .env file with: PORT, MONGO_URI, JWT_SECRET
node index
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🔄 Application Flow

1.  **Admin Creation:** Register the first user; set their role to `admin` in the database.
2.  **Onboarding:** Create **Manager** and **Employee** accounts.
3.  **Team Formation:** **Admin** logs in, goes to **Teams**, creates a team, and assigns a Manager and Members.
4.  **Task Delegation:**
    - **Manager** creates a **Task** assigned to a specific Employee.
5.  **Execution:**
    - **Employee** logs in to their **Dashboard** and uses **Quick Edit** to update their status.
6.  **Real-time Refresh:** The Dashboard automatically fetches new data upon task/team creation.

---

## 🛡 Security Architecture

- **MVC Pattern:** Clean separation between Models, Views (React), and Controllers.
- **JWT Auth:** Secure session management with 7-day token persistence.
- **RBAC Middleware:** Server-side checks verify user roles before executing sensitive logic.

---

### 🖼️ Pages & Components Preview

| Feature          | Click to View Image                                             | Description                                                                  |
| :--------------- | :-------------------------------------------------------------- | :--------------------------------------------------------------------------- |
| **Dashboard**    | [View Dashboard UI](./frontend/src/assets/AdminDash.png)        | Real-time overview with stats cards for tasks, users, and progress tracking. |
| **Tasks Page**   | [View Tasks Table UI](./frontend/src/assets/Tasks.png)          | Role-based task table with filters and quick status editing.                 |
| **Task Modal**   | [View Create Task Popup](./frontend/src/assets/TaskModal.png)   | Modal for creating and assigning tasks to team members.                      |
| **Teams Page**   | [View Teams Management UI](./frontend/src/assets/Teams.png)     | Admin view for managing teams and structure.                                 |
| **Team Details** | [View Team Detail Modal](./frontend/src/assets/TeamDetails.png) | Shows team info, manager, and member list.                                   |
| **Team Modal**   | [View Create Team Popup](./frontend/src/assets/TeamModal.png)   | Modal for adding or updating team structure.                                 |
| **Login Page**   | [View Auth UI (Login)](./frontend/src/assets/login.png)         | Clean and secure login interface with validation.                            |
| **Signup Page**  | [View Auth UI (Signup)](./frontend/src/assets/signup.png)       | Minimal signup screen with form validation.                                  |

---

### 👑 Special (Role-Based Dashboard Links)

| Role        | Direct Image Link                                                     |
| :---------- | :-------------------------------------------------------------------- |
| **Admin**   | [Admin Dashboard Screenshot](./frontend/src/assets/AdminDash.png)     |
| **Manager** | [Manager Dashboard Screenshot](./frontend/src/assets/ManagerDash.png) |
| **User**    | [User Dashboard Screenshot](./frontend/src/assets/UserDash.png)       |

---

**Designed & Developed by KULDEEP CHAVDA**
