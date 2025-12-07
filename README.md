# Project Name: Vehicle Rental System

**Live URL:** [https://your-live-url.vercel.app](https://your-live-url.vercel.app)

---

## Features

- Customer can browse vehicles and create bookings.
- Admin can manage vehicles and view all bookings.
- Role-based access control using JWT authentication.
- Vehicle availability validation during booking.
- Automatic status updates for vehicles and bookings.
- RESTful API with PostgreSQL database.

---

## Technology Stack

- **Frontend:** React.js / Next.js (if used)
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **Authentication:** JWT
- **Deployment:** Vercel
- **Other:** TypeScript, Tailwind CSS / any other styling library

---

## Setup & Usage Instructions

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/your-repo.git
cd your-repo
Install dependencies

bash
Copy code
npm install
Environment Variables
Create a .env file in the root directory:

ini
Copy code
PGHOST=your-db-host
PGUSER=your-db-user
PGPASSWORD=your-db-password
PGDATABASE=your-db-name
PGPORT=5432
JWT_SECRET=your_jwt_secret
Run locally

bash
Copy code
npm run dev
or build for production:

bash
Copy code
npm run build
npm start
API Endpoints

Method	Endpoint	Access	Description
POST	/api/v1/bookings	Customer/Admin	Create booking with start/end dates
GET	/api/v1/bookings	Role-based	Admin: view all bookings, Customer: view own bookings
PUT	/api/v1/bookings/:id	Role-based	Cancel booking (Customer) / Mark returned (Admin)

Deployment
The project is deployed on Vercel. Live link: https://your-live-url.vercel.app

GitHub & Live Deployment
GitHub Repo: https://github.com/yourusername/your-repo

Live Deployment: https://your-live-url.vercel.app

yaml
Copy code

---







