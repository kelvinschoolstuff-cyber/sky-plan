# AgriCast

AgriCast is a web-based agricultural planning application designed to help farmers in Kenya make more informed farming decisions using weather information, crop resources, and farm management tools.

The application combines weather forecasts with crop information and planting schedules to help farmers plan their agricultural activities.

## Features

- **Weather information:** View current weather conditions, hourly forecasts, and weekly forecasts using the Open-Meteo API.
- **Crop information:** Browse information about supported crops, including maize, beans, sorghum, green grams, and Irish potatoes.
- **Planting calendar:** View crop planting information and seasonal guidance for agricultural planning in Kenya.
- **Farm management:** Register and manage individual farms.
- **Planting plans:** Create, view, update, and delete planting plans associated with registered farms.
- **User authentication:** Sign up, log in, and log out using session-based authentication.
- **Protected resources:** Restrict access to personal farm and planting-plan data so users can only manage their own records.

## Technology Stack

| Area                  | Technology              |
| --------------------- | ----------------------- |
| Frontend              | React 19                |
| Frontend tooling      | Vite                    |
| Routing               | React Router            |
| Backend               | Python, Flask           |
| Database              | PostgreSQL              |
| ORM                   | SQLAlchemy              |
| Database migrations   | Flask-Migrate / Alembic |
| Password security     | Flask-Bcrypt            |
| Weather data          | Open-Meteo API          |
| Frontend dependencies | npm                     |
| Backend dependencies  | Pipenv                  |

## Project Structure

```text
sky-plan/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── ...
│   ├── migrations/
│   ├── tests/
│   ├── seed.py
│   ├── Pipfile
│   └── ...
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
├── API_CONTRACT.md
├── package.json
└── README.md
```

## Requirements

Before running the project, make sure you have:

- Node.js and npm
- Python 3
- Pipenv
- PostgreSQL
- Git

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/kelvinschoolstuff-cyber/sky-plan.git
cd sky-plan
```

### 2. Backend setup

Move into the backend directory:

```bash
cd backend
```

Install the Python dependencies:

```bash
pipenv install
```

Create a PostgreSQL database for AgriCast using your PostgreSQL installation.

Create a `.env` file inside the `backend/` directory and configure the database connection and application secret required by the backend.

Example:

```env
DATABASE_URL=postgresql://USERNAME:PASSWORD@localhost:5432/DATABASE_NAME
SECRET_KEY=your-local-secret-key
```

Replace the example values with your own local PostgreSQL credentials and database name. Do not commit your `.env` file or share application secrets.

### 3. Apply database migrations

From the `backend/` directory, run:

```bash
pipenv run flask --app app db upgrade
```

This applies the existing database migrations and creates the required database tables.

### 4. Start the backend

```bash
pipenv run flask --app app run
```

The Flask development server should be available at:

```text
http://localhost:5000
```

### 5. Frontend setup

Open a second terminal and return to the project root:

```bash
cd sky-plan
```

Install the frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend should be available at:

```text
http://localhost:5173
```

Keep both the backend and frontend development servers running while using the application.

## Vercel Deployment

The Vercel configuration deploys the Vite frontend and Flask API as separate
services on the same domain. In production, the frontend sends its `/api`
requests to Flask through the same-origin `/api` route.

Configure these production environment variables in Vercel:

- `DATABASE_URL`: PostgreSQL connection URL.
- `SECRET_KEY`: a private, randomly generated Flask secret.
- `APP_ENV`: set to `production` to enable secure cookies and database-backed
  sessions.

Apply the Flask-Migrate migrations to the production database before using the
API. The general-purpose `backend/seed.py` script also creates demonstration
user accounts with known passwords, so do not run it against a public
production database.

## Database Models

The backend uses SQLAlchemy models to manage application data.

| Model        | Purpose                                                    |
| ------------ | ---------------------------------------------------------- |
| User         | Stores registered user accounts and password hashes        |
| Farm         | Stores farms belonging to individual users                 |
| PlantingPlan | Stores planting activities associated with farms and crops |
| Crop         | Stores supported crop reference information                |
| Source       | Stores information about agricultural data sources         |
| CropCalendar | Stores crop planting-calendar information                  |

The database uses relationships and foreign keys to connect users, farms, planting plans, crops, and crop-calendar records.

## Authentication and Authorization

AgriCast uses session-based authentication.

Users can:

- Create an account.
- Log in with their registered credentials.
- Maintain an authenticated session while navigating the application.
- Log out when finished.

Protected API endpoints require authentication. Farm and planting-plan operations also enforce ownership checks to prevent users from accessing or modifying another user's records.

Weather information and public crop reference information can be accessed without requiring a logged-in session, where permitted by the application.

## API Documentation

The backend exposes REST API endpoints under:

```text
/api
```

The API supports authentication, farm management, planting-plan management, and agricultural reference data.

For the available endpoints, request methods, expected request bodies, response formats, and authentication requirements, refer to:

**[API_CONTRACT.md](API_CONTRACT.md)**

## Testing

### Backend tests

From the `backend/` directory:

```bash
pipenv run pytest -v
```

### Frontend production build

From the project root:

```bash
npm run build
```

The frontend build command checks that the application can be compiled for production.

## External Data Source

AgriCast uses the following external service:

- **Open-Meteo:** Provides weather forecast information used by the application.

Agricultural crop and planting-calendar reference information is maintained in the backend database and includes source records for reference.

Planting-calendar information should be treated as guidance rather than a guaranteed recommendation for every farm or growing condition.

## Development Notes

- The frontend and backend run as separate development servers.
- The backend uses PostgreSQL for persistent application data.
- Environment-specific configuration belongs in local environment files, not committed source code.
- Database schema changes should be managed through Flask-Migrate migrations.
- The API contract documents the expected communication between the frontend and backend.

## Project Purpose

AgriCast was developed as a student capstone project focused on applying web development, database management, REST API design, authentication, and frontend integration to an agricultural use case.

The goal is to provide Kenyan farmers with a simple platform for accessing weather information and organizing their farming activities.
