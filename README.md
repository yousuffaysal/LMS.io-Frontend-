# Full Stack Learning Management System (LMS)

## 📌 Project Overview
This project is a robust and scalable **Learning Management System (LMS)** designed to bridge the gap between instructors and students. It provides a seamless platform for creating, managing, and consuming educational content. Built with a powerful **Django** backend and a dynamic **React** frontend, it ensures a responsive and interactive user experience.

The system supports role-based access control, allowing distinct functionalities for **Instructors** (content creators) and **Students** (learners), along with an **Administrator** role for overall system management.

## ✨ Key Features
- **Authentication & Security**:
    - Secure user registration and login using JWT (JSON Web Tokens).
    - Role-based redirection and access control (Student vs. Instructor).
- **Course Management**:
    - Instructors can create, update, and delete courses.
    - Detailed course views with rich content support.
- **Enrollment System**:
    - Students can browse the course catalog and enroll in courses.
    - "My Enrollments" dashboard to track active courses.
- **User Profiles**:
    - Customizable user profiles with avatars and bio information.
    - Role-specific dashboard views.
- **Responsive Design**:
    - Fully responsive UI built with **Tailwind CSS**, ensuring compatibility across desktops, tablets, and mobile devices.

## 🛠 Tech Stack

### Backend
- **Framework**: [Django 6.0](https://www.djangoproject.com/)
- **API**: [Django REST Framework (DRF)](https://www.django-rest-framework.org/)
- **Authentication**: [SimpleJWT](https://django-rest-framework-simplejwt.readthedocs.io/)
- **Database**: SQLite (Development) / PostgreSQL (Production ready)
- **Image Processing**: Pillow

### Frontend
- **Library**: [React 18](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Lucide React](https://lucide.dev/) (Icons)
- **State/Data Fetching**: Axios, React Hooks
- **Routing**: React Router DOM

---

## 🚀 Setup Instructions

Follow these step-by-step instructions to get the project running on your local machine.

### Prerequisites
Ensure you have the following installed:
- **Python 3.10+**
- **Node.js 18+** & **npm**

### 1️⃣ Backend Setup (Django)

1.  **Navigate to the backend directory**:
    The backend logic resides in the `backend` folder.
    ```bash
    cd backend
    ```

2.  **Create a Virtual Environment**:
    It is recommended to use a virtual environment to manage dependencies locally.
    ```bash
    python -m venv venv
    ```

3.  **Activate the Virtual Environment**:
    - **macOS/Linux**:
        ```bash
        source venv/bin/activate
        ```
    - **Windows**:
        ```bash
        venv\Scripts\activate
        ```

4.  **Install Dependencies**:
    Install all required Python packages from the `requirements.txt` file (or manually if not present).
    *Note: If `requirements.txt` is missing, use the command below.*
    ```bash
    pip install django djangorestframework djangorestframework-simplejwt django-cors-headers drf-nested-routers Pillow
    ```

5.  **Apply Database Migrations**:
    Set up the database schema.
    ```bash
    python manage.py migrate
    ```

6.  **Create a Superuser (Optional)**:
    Create an admin account to access the Django Admin interface.
    ```bash
    python manage.py createsuperuser
    ```

7.  **Run the Development Server**:
    Start the backend server. It will run on `http://127.0.0.1:8000/`.
    ```bash
    python manage.py runserver
    ```

### 2️⃣ Frontend Setup (React + Vite)

1.  **Open a new terminal** and navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```

2.  **Install Dependencies**:
    Download all necessary Node modules.
    ```bash
    npm install
    ```

3.  **Start the Development Server**:
    Launch the frontend application. It will typically run on `http://localhost:5173/`.
    ```bash
    npm run dev
    ```

---

## 🔗 Access Points
- **Frontend App**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:8000/api/](http://localhost:8000/api/)
- **Admin Panel**: [http://localhost:8000/admin/](http://localhost:8000/admin/)

## 🔑 Default Credentials

For testing purposes, the following accounts have been pre-configured:

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` |
| **Instructor** | `instructor` | `instructor123` |
| **Student** | `student` | `student123` |

