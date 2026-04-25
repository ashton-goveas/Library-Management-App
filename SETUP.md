# Library Book Tracker - Setup Instructions

## Backend Setup
1. Navigate to the `backend` folder:
   ```sh
   cd backend
   ```
2. Copy `.env.example` to `.env` and fill in your MongoDB URI and JWT secret:
   ```sh
   cp .env.example .env
   # Edit .env as needed
   ```
3. Install dependencies:
   ```sh
   npm install
   ```
4. Start the backend server:
   ```sh
   npm run dev
   # or
   npm start
   ```

## Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the React app:
   ```sh
   npm start
   ```

## Usage
- Open [http://localhost:3000](http://localhost:3000) in your browser.
- Log in with a valid user (add a user to the database manually if needed).
- Manage your library books with full CRUD functionality.

## Notes
- The backend runs on port 5000 by default.
- The frontend is set up to proxy API requests to the backend.
- For first use, you may need to manually add a user to the database with a hashed password.
- All code is beginner-friendly and well-commented.
