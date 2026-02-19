# LMS Frontend

This is the frontend application for the Learning Management System (LMS), built with React, Vite, and Tailwind CSS.

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1.  Navigate to the directory:
    ```bash
    cd frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

Start the Vite development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## 🛠 Tech Stack

- **React**: UI Library
- **Vite**: Build tool and bundler
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Axios**: HTTP client
- **React Router**: Navigation
- **Lucide React**: Icons

## ✨ Features

- **Authentication**: JWT-based login and registration.
- **Role-Based Access Control**:
    - **Instructors**: Create and manage courses.
    - **Students**: Browse and enroll in courses.
    - **Admins**: View system statistics.
- **Dashboard**:
    - Personalized view based on user role.
    - Quick access to enrollments and course creation.
- **Course Management**:
    - Create, view, and delete courses (Instructor).
    - Enroll in and view courses (Student).

## 📂 Project Structure

- `src/components`: Reusable UI components.
- `src/pages`: Page components corresponding to routes.
- `src/context`: React Context for state management (e.g., AuthContext).
- `src/services`: API service configuration.

## 🔗 Backend Integration

This frontend connects to a Django DRF backend running on `http://127.0.0.1:8000`. Ensure the backend server is running for full functionality.
