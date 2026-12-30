# EduSphere – Unified CampusHub (V2)

**A Unified Smart Academic and Campus Management Platform**

EduSphere is a full-stack web application designed to simplify and centralize academic and administrative activities within an educational institution. It provides a unified platform for students, faculty members, Heads of Departments (HODs), and administrators.

The platform integrates academic management, attendance tracking, assessments, classroom activities, student performance prediction, and AI-powered academic guidance.

## Key Features

### Student Module
- View academic performance and semester results.
- Track attendance and assignments.
- Access classroom materials and announcements.
- Apply for leave and monitor application status.
- Manage personal profiles and achievements.
- Access AI-powered academic guidance.

### Staff Module
- Manage classroom activities and assignments.
- Update student marks and academic records.
- Monitor student performance.
- Manage attendance and academic information.
- Organize student groups and classroom materials.

### HOD Module
- Monitor department-level academic performance.
- Review student attendance and academic progress.
- Manage faculty information and workload.
- Review leave requests.
- Access department reports and analytics.

### Admin Module
- Manage users, departments, sections, and subjects.
- Handle registration approvals.
- Manage teaching assignments.
- Monitor system activities and audit logs.
- Generate administrative reports.

### AI and Machine Learning
- Random Forest-based student performance prediction.
- Academic risk classification.
- Gemini API integration for AI-powered academic guidance.
- FastAPI-based ML prediction service.

## System Architecture

```text
       React Frontend
     (Vite + TypeScript)
             |
             | REST API + JWT
             |
     Spring Boot Backend
       (Java + Security)
             |
      +------+------+
      |      |      |
    MySQL  FastAPI  Gemini API
           ML       AI Guidance
           Service
```

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Tailwind CSS, Vite |
| Backend | Java 21, Spring Boot, Spring Security |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Authentication | JWT |
| Machine Learning | Python, Scikit-learn, Random Forest |
| ML API | FastAPI |
| AI Integration | Gemini API |
| Build Tool | Maven |
| Version Control | Git, GitHub |

## Project Structure

```text
EduSphere/
│
├── backend/
│   ├── src/
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── ml-service/
│   ├── model/
│   ├── schemas/
│   ├── services/
│   ├── training/
│   └── main.py
│
├── .env.example
├── .gitignore
├── PROJECT_CONTEXT.md
└── README.md
```

## Installation and Setup

### Prerequisites

- Java 21 or later
- Maven
- Node.js and npm
- MySQL 8
- Python 3
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/muthumari12/Edu-sphere-Unified-Campus-Hub.git
cd Edu-sphere-Unified-Campus-Hub
```

### 2. Configure the Database

- Install and start MySQL.
- Create a database named `edusphere_db`.
- Configure your local database username and password in the backend development configuration.
- Configure a secure JWT secret and Gemini API key where required.

Do not commit local configuration files or API keys.

### 3. Start the Backend

```bash
cd backend
mvn spring-boot:run
```

Backend URL: `http://localhost:8080/api`

### 4. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

### 5. Start the Machine Learning Service

Open another terminal:

```bash
cd ml-service
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the ML service:

```bash
python main.py
```

ML service URL: `http://localhost:8000`

## Security

- Role-based access control.
- JWT-based authentication.
- Environment-based secret configuration.
- Protected API endpoints.
- Sensitive local configuration excluded from version control.

## Future Enhancements

- Mobile application integration.
- Advanced academic analytics.
- Enhanced reporting and visualization.
- Additional AI-powered student support features.

## Author

**Muthu Mari**

B.E. Computer Science and Engineering

## Repository

[EduSphere – Unified CampusHub on GitHub](https://github.com/muthumari12/Edu-sphere-Unified-Campus-Hub)

---

*EduSphere – Connecting Students, Faculty, and Administration through One Unified Platform.*