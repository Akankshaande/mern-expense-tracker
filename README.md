# Expense Tracker - Advanced (MERN) with Authentication

**Features**
- JWT Authentication (Register/Login)
- Add Income & Expense entries
- Categorize transactions
- Monthly summary (totals, category breakdown, daily trend)
- Pie chart (expenses by category), Bar chart (income vs expense by month)
- Clean, responsive UI

## Quick start (local)
1. Start MongoDB locally or use Atlas.
2. Backend:
   ```bash
   cd backend
   cp .env.example .env
   # set MONGO_URI and JWT_SECRET
   npm install
   npm run dev   # or npm start
   ```
3. Frontend:
   ```bash
   cd frontend
   cp .env.example .env  # ensure VITE_API_BASE points to backend, default http://localhost:5000
   npm install
   npm run dev
   ```
4. Open the frontend URL (e.g., http://localhost:5173), register a new account, then add transactions.
