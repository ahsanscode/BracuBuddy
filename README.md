# BracuBuddy — Student Housing & Workflow Platform

A full-stack prototype for **BracuBuddy**, a student shared-housing search and verification platform tailored to Bangladesh's bachelor rental culture around BRAC University (Merul Badda, Aftabnagar, Mohakhali, Niketon).

## Features
- **Bachelor-Friendly Housing Directory:** Browse and filter private rooms, shared seats, and bachelor sublets by area.
- **Verified Accommodation Workflow:** Mark private housing listings as verified and trigger university authority notification logs to improve student safety and trust.
- **Roommate & Listing Auto-Matching:** Submit student housing preferences (area & max budget) to automatically match with the best verified listing.

## Tech Stack
- **Backend:** Python, Django 5, Django REST Framework
- **Frontend:** React 18, Vite
- **Database:** PostgreSQL 16 (via Docker Compose)

## Quick Start

### 1. Start PostgreSQL
```bash
docker compose up -d
```

### 2. Run the Django Backend
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```
Backend API runs at `http://localhost:8000/api/`.

### 3. Run the React Frontend
Open a new terminal from the project root:
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/listings/` | List housing ads (supports `?area=` and `?verified=true`) |
| `POST` | `/api/listings/` | Create a new bachelor housing listing |
| `POST` | `/api/listings/{id}/verify_and_notify/` | Verify listing and log university authority notification |
| `GET` | `/api/matches/` | List student roommate/housing match requests |
| `POST` | `/api/matches/` | Create a match request and auto-assign best verified listing |
