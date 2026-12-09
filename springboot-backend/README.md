# YatraRide Nepal — Spring Boot backend

This is a Java/Spring Boot replacement for the Express backend in the original project.
The existing `index.html`, `login.html`, `admin.html`, CSS and frontend JavaScript are
kept compatible: API paths and JSON field names are preserved.

## Requirements

- Java 25 or newer
- Maven 3.6.3 or newer
- The original project frontend files in the parent folder:
  `index.html`, `login.html`, `admin.html`, `css/`, and `js/`

## Install Java and Maven on Fedora

```bash
sudo dnf install java-17-openjdk-devel maven
java -version
mvn -version
```

## Put this folder in your project

Extract this `springboot-backend` folder into the root of your existing
`yatra-ride-nepal123-main` project. It should sit beside `index.html` and `backend/`.

```text
yatra-ride-nepal123-main/
├── index.html
├── login.html
├── admin.html
├── css/
├── js/
├── backend/                 # old Node backend; keep it for now
└── springboot-backend/      # this Java backend
    ├── pom.xml
    ├── src/
    └── data/
```

## Preserve your existing SQLite bookings

GitHub ZIP downloads omit ignored database files. Your local Node project may still
have the real database at `backend/database/yatraride.db`.

Before running Spring Boot, from the project root:

```bash
mkdir -p springboot-backend/data
cp backend/database/yatraride.db springboot-backend/data/yatraride.db
```

If that database file does not exist, skip the `cp` command. Spring Boot creates a
new empty database automatically. Keep the original `backend/` folder and database
as a backup until the Java version has been tested.


## Configure administrator credentials

The Java application reads administrator credentials from the original
`backend/.env` file using the configuration import in
`src/main/resources/application.properties`.

Keep the original `backend/.env` file in the project root.
Do not upload it to GitHub.

The required variables are:

- ADMIN_USERNAME
- ADMIN_PASSWORD_HASH

The `.env` file is intentionally excluded from this repository.
If setting up the project on another computer, create your own
`backend/.env` file with your administrator credentials.

Start the Java backend from inside `springboot-backend`:

```bash
mvn spring-boot:run
```

For local HTTP testing, `COOKIE_SECURE` defaults to `false`.
Set it to `true` only when running behind HTTPS in production.

## Test

- `http://localhost:3000/` — home page
- `http://localhost:3000/api/test` — backend connection test
- `http://localhost:3000/login.html` — admin login
- `http://localhost:3000/admin.html` — redirects to login unless authenticated

Test a booking using the reservation form, then sign in to the admin dashboard.

## API routes preserved

| Method | Route | Access |
|---|---|---|
| GET | `/api/csrf-token` | Public |
| POST | `/api/admin/login` | Public + CSRF + 5 attempts / 15 min |
| GET | `/api/admin/session` | Public |
| POST | `/api/admin/logout` | CSRF |
| GET | `/api/test` | Public |
| POST | `/api/bookings` | Public |
| GET | `/api/bookings` | Admin |
| PUT | `/api/bookings/{id}/status` | Admin + CSRF |
| DELETE | `/api/bookings/{id}` | Admin + CSRF |
| GET | `/api/bookings/search?q=...` | Admin |

The Java implementation uses JDBC with SQLite so it can use the existing SQLite
schema without requiring a JPA/Hibernate dialect.
