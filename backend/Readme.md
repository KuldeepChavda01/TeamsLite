Here is the complete **README.md** for your backend. I have combined your existing Auth and Team logic with the new Task system into one cohesive, professional document.

---

# 🚀 TeamsLite Backend API

**TeamsLite** is a robust Task Management System featuring Role-Based Access Control (RBAC). It is designed to manage organizational hierarchies where Admins, Managers, and Employees have distinct permissions and data views.

## 🛠 Project Information

- **Architecture:** MVC (Models, Views, Controllers)
- **Authentication:** JWT (JSON Web Tokens) with 7-day expiration
- **Security:** Password hashing via Bcrypt & Role-Based Authorization Middleware
- **Validation:** Express-Validator for strict data integrity

## 📂 Folder Structure

```text
config/         # Database connection (MongoDB)
controllers/    # Business logic (Auth, Team, Task)
middleware/     # Auth (protect) & Role guards (authorize)
models/         # Mongoose Schemas (User, Team, Task)
routes/         # API Endpoints
validators/     # Request body validation logic
index.js        # Entry point
```

---

## 🚦 API Endpoints

### 1. Authentication (`/api/auth`)

| Method | Endpoint  | Description              | Access |
| :----- | :-------- | :----------------------- | :----- |
| POST   | `/signup` | Register a new user      | Public |
| POST   | `/login`  | Authenticate & get token | Public |

**Login Response Example:**

```json
{
  "success": true,
  "message": "Login success",
  "user": {
    "id": "65de...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "manager"
  },
  "token": "eyJhbG..."
}
```

### 2. Team Management (`/api/teams`)

| Method | Endpoint   | Description               | Access    |
| :----- | :--------- | :------------------------ | :-------- |
| POST   | `/`        | Create a new team         | Admin     |
| GET    | `/my-team` | View user's assigned team | All Roles |

**Create Team Payload:**

```json
{
  "name": "Backend Squad",
  "manager": "MANAGER_USER_ID",
  "members": ["EMP_ID_1", "EMP_ID_2"]
}
```

### 3. Task Management (`/api/tasks`)

| Method | Endpoint | Description                  | Access         |
| :----- | :------- | :--------------------------- | :------------- |
| POST   | `/`      | Create a new task            | Admin, Manager |
| GET    | `/`      | Get tasks (Filtered by role) | All Roles      |
| PATCH  | `/:id`   | Update task status           | All Roles\*    |
| DELETE | `/:id`   | Remove a task                | Admin          |

**Create Task Payload:**

```json
{
  "title": "Database Optimization",
  "description": "Index the task collection for faster queries.",
  "status": "todo",
  "assignedTo": "EMPLOYEE_USER_ID",
  "teamId": "TEAM_ID"
}
```

---

## 🔐 Role-Based Privacy Logic (RBAC)

The API automatically filters data based on the token provided:

- **Admin:** Has a "God View." Can see and delete all tasks and teams.
- **Manager:** Can only see tasks belonging to the **team they manage**. Can create tasks for their members.
- **Employee:** Can only see tasks **assigned specifically to them**. They can only update the `status` of their own tasks.

---

## 🧪 How to Test in Postman

1.  **Register Users:** Create one user for each role (`admin`, `manager`, `employee`) via `POST /api/auth/signup`.
2.  **Login:** Login via `POST /api/auth/login` to receive your JWT.
3.  **Set Authorization:** \* In Postman, go to the **Authorization** tab.
    - Select **Type**: `Bearer Token`.
    - Paste your token into the **Token** field.
    - _(Alternatively: In the **Headers** tab, add `Authorization` as the Key and `Bearer YOUR_TOKEN` as the Value)._
4.  **Create Team:** As **Admin**, create a team using the `manager` and `employee` IDs.
5.  **Create Task:** As **Manager**, create a task and assign it to an **Employee ID**.
6.  **Verify:** Log in as the **Employee**, set the new Bearer Token, and call `GET /api/tasks`. You should see only the task assigned to you.

---
