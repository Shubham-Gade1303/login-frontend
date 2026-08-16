# Login Frontend

A modern and responsive Login & Registration Frontend built using **React.js**. This application communicates with a Spring Boot backend using REST APIs to authenticate users and manage registration.

## Features

- User Registration
- User Login
- Responsive User Interface
- API Integration with Spring Boot Backend
- Axios for HTTP Requests
- React Hooks
- Component-Based Architecture
- Form Validation

## Tech Stack

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Axios
- Node.js
- npm
- VS Code

## Project Structure

```
src
├── components
├── pages
├── services
├── App.js
├── index.js
└── App.css
```

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/Shubham-Gade1303/login-frontend.git
```

### Navigate to Project

```bash
cd login-frontend
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm start
```

The application will start at:

```
http://localhost:3000
```

## Backend Configuration

Make sure the Spring Boot backend is running.

Default Backend URL:

```
http://localhost:8082
```

If your backend URL changes, update the API URL in your Axios configuration.

Example:

```javascript
const BASE_URL = "http://localhost:8080";
```

## Application Flow

1. User opens the application.
2. User registers with their details.
3. Registration data is sent to the Spring Boot backend.
4. User logs in using email and password.
5. Backend validates the credentials.
6. Success or error message is displayed on the frontend.

## Screens

- Registration Page or on that page Login button is created 
- Success/Error Messages

## Future Improvements

- JWT Authentication
- Protected Routes
- Dashboard Page
- Forgot Password
- Remember Me
- User Profile
- Dark Mode
- Responsive Mobile Design
- Toast Notifications
- Form Validation using React Hook Form

## Backend Repository

Connect this frontend with the Spring Boot backend:
added new API 

**Backend Repository:**
https://github.com/Shubham-Gade1303/login-backend

## Author

**Shubham Gade**

- GitHub: https://github.com/Shubham-Gade1303

## License

This project is developed for learning and practice purposes.
