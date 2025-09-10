# Investment Portfolio App - API Contracts & Integration Plan

## API Endpoints Required

### 1. Investment Management
- `GET /api/investments` - Get all user investments
- `POST /api/investments` - Create new investment
- `PUT /api/investments/{id}` - Update investment
- `DELETE /api/investments/{id}` - Delete investment

### 2. Transaction Management  
- `GET /api/investments/{id}/transactions` - Get investment transactions
- `POST /api/investments/{id}/transactions` - Add deposit/withdrawal

### 3. Portfolio Analytics
- `GET /api/portfolio/summary` - Get portfolio summary stats
- `GET /api/portfolio/monthly-data` - Get monthly profit chart data

## Data Models

### Investment Model
```javascript
{
  id: string,
  name: string,
  investmentDate: string (ISO date),
  initialAmount: number,
  type: string, // 'stocks', 'crypto', 'bonds', 'real_estate', 'etf'
  interestRate: number, // default 0.05 (5%)
  status: string // 'active', 'closed'
}
```

### Transaction Model
```javascript
{
  id: string,
  investmentId: string,
  type: string, // 'deposit', 'withdrawal'
  amount: number,
  date: string (ISO date),
  description: string
}
```

## Mock Data to Replace

### File: `/app/frontend/src/data/mockInvestments.js`
Currently contains 5 sample investments with transactions. This will be replaced with API calls.

### Frontend Components to Update:
- `InvestmentDashboard.jsx` - Replace `mockInvestments` state with API calls
- Add API integration using axios for all CRUD operations
- Replace portfolio calculations with backend-computed data

## Backend Implementation Plan

1. **MongoDB Collections:**
   - `investments` - Store investment records
   - `transactions` - Store deposit/withdrawal transactions

2. **Business Logic:**
   - Automatic interest calculation based on time difference and 5% monthly rate
   - Portfolio summary calculations (total invested, current value, profit/loss)
   - Monthly profit trend data generation

3. **Integration Points:**
   - Replace `useState(mockInvestments)` with API data fetching
   - Update form submissions to POST to backend
   - Replace mock calculations with backend-computed values

## Export Functionality
- Backend endpoints for generating CSV/PDF reports
- File download handling in frontend

## Authentication (Future)
- User-based investment tracking (currently single-user mock data)
- JWT token authentication for API access