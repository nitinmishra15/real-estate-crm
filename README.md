# Real Estate Lead Management Dashboard (Mini CRM)

A React-based Real Estate Lead Management Dashboard designed to help manage, track, and organize customer enquiries efficiently.

This application provides a centralized dashboard where users can view leads, search and filter records, track lead statuses, add new leads, manage customer details, and analyze lead data.

## Features

### Part A – Mandatory Features

- **Leads Management:** Displays 31 sample leads with Name, Phone, Email, Project, Budget, Source, Status, and Date.
- **Search Leads:** Search leads by customer name or phone number.
- **Status Filter:** Filter leads according to their current status.
- **Dashboard Summary:** Displays total leads and status-wise lead counts.
- **Add New Lead:** Add new customer enquiries using a form.
- **Form Validation:** Validates required fields, 10-digit phone numbers, and email addresses.
- **Lead Details:** View individual customer information by selecting a lead.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.

### Part B – Additional Features

- **Login Authentication:** Login functionality with protected application routes.
- **Update Lead Status:** Change the status of an individual lead.
- **Add Notes:** Add notes to customer records.
- **Local Storage:** Saves lead updates, notes, and authentication state in browser localStorage.
- **Advanced Filters:** Filter leads by Source and Project.
- **Sorting:** Sort leads by name, date, and budget.
- **Pagination:** Navigate through leads with configurable page sizes.
- **Analytics Chart:** Visualize leads by source using Recharts.
- **CSV Export:** Export leads to a CSV file, respecting the current search, filters, and sorting.

## Technologies Used

- React.js
- JavaScript
- Vite
- React Router
- Recharts
- CSS3
- HTML5
- Browser localStorage

## Project Structure

```text
real-estate-crm/
├── public/
├── src/
│   ├── components/
│   │   ├── LeadChart.jsx
│   │   ├── LeadForm.jsx
│   │   ├── LeadsTable.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── SummaryCards.jsx
│   ├── context/
│   │   └── LeadContext.jsx
│   ├── data/
│   │   └── leads.json
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── LeadDetails.jsx
│   │   └── Login.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md

## Demo Login Credentials

Update these values with the actual credentials configured in the application:

- **Email:** admin@gmail.com
- **Password:** admin123

## Data Storage

The application uses local JSON data for initial sample leads and browser localStorage to persist lead updates, notes, and authentication state.

No backend database is connected in this version.

## Future Improvements

- Backend API integration.
- Database integration for persistent lead management.
- Role-based access control.
- Real-time lead updates.
- Advanced analytics and reporting.


