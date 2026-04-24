# Quick Start Guide

## What's Included

A complete Claude Token Usage Dashboard with two pages built with SGDS components and ECharts.

## Installation & Running

### Prerequisites
- Node.js 16+ installed

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```
Open browser to `http://localhost:5173`

### Build for production
```bash
npm run build
```

## Pages

### 1. Dashboard
- **Daily Token Consumption** - Line chart of the past 30 days
- **Department Comparison** - Bar chart across 4 departments
- **Employee Leaderboard** - Ranked table of token usage

### 2. Request Credits
- **Employee List** - Same leaderboard table
- **Request Link** - Click to open credit request form
- **Modal Form** - Submit credit requests with reason
- **Toast** - Confirmation notification on submit

## Features

✅ Real SGDS components (`<sgds-button>`, `<sgds-table>`, `<sgds-modal>`, etc.)
✅ ECharts with SGDS color palette
✅ Responsive layout with `sgds:` utilities
✅ Mock data for demonstration
✅ Production-ready build

## Architecture

```
src/
├── App.jsx              - Main app router
├── pages/
│   ├── Dashboard.jsx    - Dashboard with charts
│   └── RequestCredits.jsx - Request form & modal
├── index.css            - SGDS imports
└── main.jsx             - Entry point
```

## Mock Data Structure

Each employee has:
- `name` - Employee name
- `department` - HR | Finance | Productivity Team | Forward Deployed Team
- `designation` - Job title
- `tokenConsumption` - Tokens used (20k-61k)
- `creditBalance` - Available credits (5k-25k)

## Customization

### Connect to Real API
In `Dashboard.jsx` and `RequestCredits.jsx`, replace mock data with API calls:

```jsx
useEffect(() => {
  fetch('/api/employees')
    .then(r => r.json())
    .then(data => setEmployees(data))
}, [])
```

### Change Department Names
Edit the department list in both page files.

### Customize Charts
Edit the ECharts options in `Dashboard.jsx` to change colors, formats, etc.

## Troubleshooting

**Port 5173 already in use?**
```bash
npm run dev -- --port 3000
```

**Components not displaying?**
Ensure `import '@govtechsg/sgds-web-component'` is in `main.jsx`.

**Styles not loading?**
Check that SGDS CSS imports are in `src/index.css` in the correct order.

## Support

- SGDS Docs: https://designsystem.tech.gov.sg/
- ECharts Docs: https://echarts.apache.org/
