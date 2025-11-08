# Real Estate Website - Simplified Version

A beginner-friendly real estate website with clean, minimal code. This project includes both frontend and backend, ready for cloud SQL hosting.

## Project Structure

```
real-estate-website/
├── frontend/          # Frontend files (HTML, CSS, JavaScript)
├── backend/           # Backend server (Node.js/Express)
├── database/          # Database schema and setup files
└── README.md          # This file
```

## Features

- ✅ Clean, minimal HTML pages
- ✅ Modern CSS styling
- ✅ Beginner-friendly JavaScript
- ✅ Node.js/Express backend
- ✅ SQL database support (ready for cloud hosting)
- ✅ RESTful API endpoints
- ✅ Responsive design

## Setup Instructions

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Setup Database

1. Create a MySQL database (local or cloud)
2. Run the SQL schema file: `database/schema.sql`
3. Update `.env` file with your database credentials

### 3. Configure Environment Variables

Create a `.env` file in the `backend` folder:

```
DB_HOST=your-database-host
DB_USER=your-database-user
DB_PASSWORD=your-database-password
DB_NAME=your-database-name
PORT=3000
```

### 4. Start Backend Server

```bash
cd backend
npm start
```

The server will run on `http://localhost:3000`

### 5. Open Frontend

Open `frontend/index.html` in your web browser, or use a local server.

## API Endpoints

- `GET /api/properties` - Get all properties (supports filters: type, status, location, featured, limit)
- `GET /api/properties/:id` - Get single property by ID
- `POST /api/contact` - Submit contact form
- `POST /api/inquiries` - Submit property inquiry
- `GET /api/health` - Health check

## Database Tables

- `properties` - Property listings
- `contact_messages` - Contact form submissions
- `property_inquiries` - Property inquiry submissions

## Technology Stack

- Frontend: HTML, CSS, JavaScript (Vanilla)
- Backend: Node.js, Express
- Database: MySQL (compatible with cloud SQL)

## Notes for Beginners

- All code includes comments explaining what it does
- Simple, readable code structure
- No complex frameworks - easy to understand and modify
- Ready to deploy to cloud hosting platforms

## Next Steps

1. Add your property data to the database
2. Customize the design and content
3. Deploy to cloud hosting (AWS, Azure, Google Cloud, etc.)
4. Connect to cloud SQL database

