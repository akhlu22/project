# Campus HP

Campus HP is a MERN-stack college finder for Himachal Pradesh. It includes a React directory, an Express API, MongoDB models, registration/login, district and course filters, institution profiles, and a CSV import script.

## Requirements

- Node.js 20 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Run locally on Windows

1. In the project folder, install dependencies:

   ```powershell
   npm install
   ```

2. Create the server environment file and set a private JWT secret:

   ```powershell
   Copy-Item server\.env.example server\.env
   ```

   Edit `server\.env` and replace `JWT_SECRET` with a private random value of at least 32 characters. The example points to a local MongoDB database at `mongodb://127.0.0.1:27017/campus_hp`. For Atlas, set `MONGO_URI` to your own connection string. Never commit or share the real `.env` file.

3. Import the directory into MongoDB:

   ```powershell
   npm run seed
   ```

4. Start the API and React development server:

   ```powershell
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173).

## Features

- Search by institution name, course/degree, or district.
- Filter by district, course, and institution type.
- Paginated college and university results, with a separate detail profile for each record.
- Register, log in, and log out. Passwords are hashed with bcrypt; the API issues expiring JWTs.
- The seed command is safe to rerun: it updates existing records by their CSV `college_id`.

## Data notes

The app reads `himachal_pradesh_colleges.csv` at the project root. It contains the supplied directory's colleges and universities. The directory does not include fees, so those values remain empty in the database and the profile page asks students to confirm fees with the institution. Some websites and contacts are also absent; the app displays “Not listed” instead of inventing contact details.

The supplied directory advises verifying courses and contacts with institutions. Please confirm current admissions, fees, and affiliation details before publishing the site.

## API overview

- `GET /api/health`
- `GET /api/colleges?q=&district=&degree=&category=&kind=&page=&limit=`
- `GET /api/colleges/filters`
- `GET /api/colleges/stats`
- `GET /api/colleges/:sourceId`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (Bearer token required)
