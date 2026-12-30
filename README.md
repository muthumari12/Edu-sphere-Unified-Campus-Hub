# EDUSPHERE – UNIFIED CAMPUSHUB (V2)

Official B.E. Final Year Computer Science Academic Platform.

## Architecture

```
React Frontend (Vite + TS + Tailwind)
      │
      │ REST API + JWT
      ▼
Spring Boot Backend (Java 21+, Spring Security, JPA, Apache POI)
      │
      ├───────► MySQL (Single Source of Truth)
      │
      ├───────► FastAPI ML Service (Random Forest Semester Prediction)
      │
      └───────► Gemini API (Academic Guidance & Explanation)
```


## Demo Access

Demo login credentials are not published in this repository.
For access, configure your own accounts using the application's
database initialization process.

## Running the Services

### 1. Spring Boot Backend
```bash
cd backend
mvn spring-boot:run
```
Backend runs on `http://localhost:8080/api`

### 2. React Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

### 3. FastAPI ML Service
```bash
cd ml-service
pip install -r requirements.txt
python main.py
```
ML service runs on `http://localhost:8000`
