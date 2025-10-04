# 🏢 Companies API - Full Stack Application

A complete full-stack application for managing company information with a beautiful React frontend and robust Node.js backend API.

## 📋 Project Overview

This project is a **Companies Directory Management System** that allows users to:
- **Create, Read, Update, Delete** company information
- **Search and Filter** companies by various criteria
- **View companies** in an attractive card-based layout
- **Manage company data** through an intuitive web interface

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger
- **Dotenv** - Environment variables management

### Frontend
- **React.js** - JavaScript library for building user interfaces
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool and development server
- **ES6+** - Modern JavaScript features

## 📁 Project Structure

```
Abhishek_Task/
├── backend/                 # Backend API server
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Request handlers
│   │   ├── middlewares/    # Custom middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── utils/          # Utility functions
│   │   ├── app.js          # Express app setup
│   │   └── server.js       # Server entry point
│   ├── .env.example        # Environment variables template
│   ├── .gitignore          # Git ignore rules
│   ├── package.json        # Backend dependencies
│   └── README.md           # Backend documentation
├── frontend/               # React frontend application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Header.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── CompanyList.jsx
│   │   │   └── CompanyForm.jsx
│   │   ├── App.jsx         # Main application component
│   │   ├── main.jsx        # Application entry point
│   │   └── index.css       # Global styles
│   ├── package.json        # Frontend dependencies
│   └── vite.config.js      # Vite configuration
└── README.md               # This file
```

## 🚀 Features

### Backend API Features
- ✅ **RESTful API** with full CRUD operations
- ✅ **Advanced Filtering** by name, industry, location
- ✅ **Text Search** across multiple fields
- ✅ **Data Validation** and error handling
- ✅ **MongoDB Integration** with Mongoose ODM
- ✅ **Environment Configuration** for different deployments

### Frontend Features
- ✅ **Modern UI/UX** with Tailwind CSS
- ✅ **Responsive Design** for all devices
- ✅ **Real-time Search** and filtering
- ✅ **Company Cards** with beautiful layout
- ✅ **Modal Forms** for adding companies
- ✅ **Inline Editing** capabilities
- ✅ **Delete Confirmation** dialogs
- ✅ **Loading States** and error handling

## 🏃‍♂️ Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your MongoDB connection string
# MONGODB_URI=mongodb://127.0.0.1:27017/companies_db

# Start development server
npm run dev
```

### Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:4000
- **Health Check**: http://localhost:4000/health

## 📚 API Endpoints

### Base URL: `http://localhost:4000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/companies` | Get all companies with filters |
| POST | `/companies` | Create a new company |
| GET | `/companies/:id` | Get company by ID |
| PATCH | `/companies/:id` | Update company |
| DELETE | `/companies/:id` | Delete company |

### Query Parameters for Filtering
- `q` or `search` - Text search across name, industry, location, description
- `name` - Filter by company name
- `industry` - Filter by industry
- `location` - Filter by location
- `page` - Page number for pagination
- `limit` - Number of items per page
- `sort` - Sort order (e.g., `-createdAt` for newest first)

### Example API Calls
```bash
# Get all companies
GET /api/companies

# Search for technology companies
GET /api/companies?q=technology

# Filter by industry
GET /api/companies?industry=Technology

# Get companies in specific location
GET /api/companies?location=San Francisco
```

## 🎨 UI Components

### Header Component
- Application title and description
- "Add Company" button with icon

### FilterBar Component
- Search input for text search
- Individual filters for name, industry, location
- Clear filters functionality

### CompanyList Component
- Grid layout of company cards
- Inline editing capabilities
- Delete confirmation
- Company information display with icons

### CompanyForm Component
- Modal form for adding new companies
- Form validation
- Responsive layout
- Loading states

## 🔧 Configuration

### Environment Variables (.env)
```env
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/companies_db
```

### Database Schema
```javascript
{
  name: String (required),
  industry: String,
  location: String,
  size: Number,
  foundedYear: Number,
  website: String,
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🛡️ Validation & Error Handling

### Backend Validation
- Required field validation (company name)
- Data type validation (numbers for size, foundedYear)
- MongoDB schema validation
- Error responses with proper HTTP status codes

### Frontend Validation
- Form validation for required fields
- HTML5 input validation (number, url, required)
- Real-time input sanitization
- User-friendly error messages

## 🎯 Key Features Implementation

### Search & Filtering
- Real-time search across multiple fields
- Individual field filtering
- Case-insensitive search
- Clean URL parameter handling

### Responsive Design
- Mobile-first approach
- Grid layout adapts to screen size
- Touch-friendly interface
- Optimized for all devices

### User Experience
- Smooth animations and transitions
- Loading states and feedback
- Intuitive navigation
- Professional styling

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB (local or cloud)
2. Configure environment variables
3. Install dependencies: `npm install`
4. Start production server: `npm start`

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Configure API endpoint URLs for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is created for educational and portfolio purposes.

## 👨‍💻 Developer

**Abhishek** - Full Stack Developer

---

## 🎉 Project Highlights

- **Complete Full-Stack Solution** - Both backend and frontend working seamlessly
- **Modern Tech Stack** - Latest technologies and best practices
- **Professional UI/UX** - Beautiful, responsive design
- **Production Ready** - Proper error handling, validation, and deployment ready
- **Scalable Architecture** - Well-structured code for future enhancements

This project demonstrates proficiency in modern web development technologies and best practices, making it an excellent portfolio piece for showcasing full-stack development skills.
